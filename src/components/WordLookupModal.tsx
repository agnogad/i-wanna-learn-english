import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { BookmarkCheck, BookmarkPlus, BookOpen, Check, Volume2, X } from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level } from '../types';
import { lookupWordOffline } from '../utils/offlineDictionary';
import { speakText } from '../utils/speech';
import { SHEET_SPRING, useIsMobile, useScrollLock } from './MotionPrimitives';
import { useI18n } from '../i18n';

export interface ActiveWordLookup {
  word: string;
  contextSentence?: string;
  level?: Level;
  accent?: 'en-US' | 'en-GB';
}

interface WordLookupModalProps {
  active: ActiveWordLookup | null;
  onClose: () => void;
  store: AppStore;
}

export const WordLookupModal: React.FC<WordLookupModalProps> = ({ active, onClose, store }) => {
  const { data, addCustomVocab, updateVocabProgress } = store;
  const { t, levelLabel } = useI18n();
  const isMobile = useIsMobile();
  const dragControls = useDragControls();
  const [customNote, setCustomNote] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  useScrollLock(Boolean(active));

  const result = useMemo(() => {
    if (!active) return null;
    return lookupWordOffline(active.word, data.customVocab, active.contextSentence ?? '');
  }, [active, data.customVocab]);

  useEffect(() => {
    setCustomNote('');
    setJustSaved(false);
  }, [active?.word]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, onClose]);

  const isAlreadySaved = useMemo(() => {
    if (!result) return false;
    if (justSaved) return true;
    if (result.existingVocabId) {
      const prog = data.vocabProgress[result.existingVocabId];
      if (result.source === 'custom') return true;
      return Boolean(prog?.bookmarked || prog?.status === 'learning' || prog?.status === 'mastered');
    }
    return data.customVocab.some(
      (item) => item.word.toLowerCase() === result.word.toLowerCase()
    );
  }, [data.customVocab, data.vocabProgress, justSaved, result]);

  const handleSave = () => {
    if (!result || isAlreadySaved) return;

    if (result.existingVocabId && result.source === 'vocab') {
      updateVocabProgress(result.existingVocabId, {
        bookmarked: true,
        status: 'learning',
      });
      setJustSaved(true);
      return;
    }

    const noteText =
      customNote.trim() ||
      result.definition ||
      t('dict.savedFromContext');

    addCustomVocab({
      id: `custom-v-${Date.now()}`,
      word: result.word,
      ipa: result.ipa || '/—/',
      pos: result.pos,
      level: active?.level ?? result.level,
      category: 'Personal Deck',
      definition: noteText,
      example: active?.contextSentence || result.example || `I practiced the word "${result.word}" in context.`,
    });
    setJustSaved(true);
  };

  const speechAccent = active?.accent ?? data.audioPrefs.accent ?? 'en-US';

  return (
    <AnimatePresence>
      {active && result && (
        <motion.div
          key="word-lookup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed inset-0 z-50 overflow-hidden flex items-end sm:items-center justify-center p-0 sm:p-4 bg-scrim"
          role="dialog"
          aria-modal="true"
          aria-label={t('dict.title')}
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            key={isMobile ? 'word-sheet-mobile' : 'word-modal-desktop'}
            initial={isMobile ? { y: '100%' } : { opacity: 0, y: 14, scale: 0.96 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={SHEET_SPRING}
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.4 }}
            onDragEnd={(_, info) => {
              if (isMobile && (info.offset.y > 80 || info.velocity.y > 360)) {
                onClose();
              }
            }}
            style={{ willChange: 'transform' }}
            className="relative z-10 w-full max-w-full sm:max-w-md overflow-hidden rounded-t-[28px] sm:rounded-[26px] border-t sm:border border-rule bg-paper surface-float p-5 sm:p-6 pb-safe space-y-4"
          >
            <div
              onPointerDown={(e) => {
                if (isMobile) dragControls.start(e);
              }}
              className="sm:hidden flex justify-center -mt-2 pb-1 cursor-grab active:cursor-grabbing touch-none"
              aria-hidden="true"
            >
              <span className="w-10 h-1.5 rounded-full bg-rule" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                    <BookOpen className="w-3 h-3" aria-hidden="true" />
                    <span>{t('dict.title')}</span>
                  </span>
                  {result.found && (
                    <span className="rounded-full bg-paper-2 border border-rule px-2 py-0.5 font-mono text-[10px] font-semibold text-muted">
                      {levelLabel(result.level)} · {result.pos}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-extrabold text-ink tracking-tight break-words">
                  {result.word}
                </h3>
                {result.ipa && (
                  <p className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent-soft-ink">
                    {result.ipa}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    speakText(result.word, { accent: speechAccent, rate: data.audioPrefs.rate })
                  }
                  aria-label={t('common.listen')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper-2 text-accent hover:border-accent transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('common.close')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Definition & Context */}
            {result.found ? (
              <div className="rounded-2xl border border-rule bg-paper-2 p-4 space-y-2.5">
                <p className="text-sm font-medium text-ink leading-relaxed">
                  {result.definition}
                </p>
                {result.example && (
                  <p className="text-xs text-muted italic leading-relaxed pt-2 border-t border-rule-2">
                    “{result.example}”
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-rule bg-paper-2 p-4 space-y-3">
                <p className="text-xs text-muted leading-relaxed">
                  {t('dict.notInBank')}
                </p>
                {active.contextSentence && (
                  <p className="text-xs text-ink-2 italic leading-relaxed border-l-2 border-accent pl-3">
                    “{active.contextSentence}”
                  </p>
                )}
                {!isAlreadySaved && (
                  <input
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder={t('dict.addNotePlaceholder')}
                    className="w-full rounded-xl border border-rule bg-paper px-3 py-2 text-xs text-ink placeholder:text-muted min-h-[40px]"
                  />
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  speakText(
                    result.example
                      ? `${result.word}. ${result.example}`
                      : active.contextSentence
                        ? `${result.word}. ${active.contextSentence}`
                        : result.word,
                    { accent: speechAccent, rate: data.audioPrefs.rate }
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rule bg-paper-2 px-4 py-2.5 text-xs font-bold text-ink hover:border-accent transition-colors min-h-[44px]"
              >
                <Volume2 className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{t('dict.hearInContext')}</span>
              </button>

              <button
                type="button"
                disabled={isAlreadySaved}
                onClick={handleSave}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold min-h-[44px] transition-colors ${
                  isAlreadySaved
                    ? 'bg-ok-soft text-ok-ink border border-ok/30'
                    : 'btn-meadow'
                }`}
              >
                {isAlreadySaved ? (
                  <>
                    {justSaved ? (
                      <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{t('dict.inYourDeck')}</span>
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
                    <span>{t('dict.saveToDeck')}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
