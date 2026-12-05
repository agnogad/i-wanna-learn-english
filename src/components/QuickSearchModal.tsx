import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, Volume2, X } from 'lucide-react';
import { SNAPPY_SPRING, useScrollLock } from './MotionPrimitives';
import type { Level, NavTab, VocabItem } from '../types';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { CURATED_SHADOWING } from '../data/shadowing';
import { IDIOMS_AND_COLLOCATIONS, IRREGULAR_VERBS, PHRASAL_VERBS } from '../data/referenceDesk';
import { READING_PASSAGES } from '../data/readingPassages';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import { LISTENING_VIDEOS } from '../data/listeningVideos';
import { MINIMAL_PAIRS, PRONUNCIATION_TRAPS } from '../data/pronunciationLab';
import { WORD_FAMILIES } from '../data/wordFamilies';
import { CONFUSABLE_PAIRS } from '../data/confusables';
import { speakText } from '../utils/speech';
import { useI18n } from '../i18n';

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  customVocab: VocabItem[];
  onJumpToGrammar: (lessonId: string) => void;
  onJumpToReference: () => void;
  onJumpToShadowing: (sessionId: string) => void;
  onJumpToListening: (videoId: string, level: Level) => void;
  onJumpToPractice: (mode: 'reading' | 'writing' | 'dialogue' | 'listening', level: Level) => void;
  onNavigate: (tab: NavTab) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  open,
  onClose,
  customVocab,
  onJumpToGrammar,
  onJumpToReference,
  onJumpToShadowing,
  onJumpToListening,
  onJumpToPractice,
  onNavigate,
}) => {
  const { t } = useI18n();
  const [query, setQuery] = useState<string>('');
  const deferredQuery = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const allVocab = useMemo(
    () => (open ? [...customVocab, ...ALL_VOCABULARY] : []),
    [open, customVocab]
  );

  const results = useMemo(() => {
    if (!open) {
      return {
        grammar: [],
        vocab: [],
        irregular: [],
        phrasal: [],
        idioms: [],
        families: [],
        confusables: [],
        readings: [],
        writing: [],
        dialogues: [],
        listening: [],
        pronunciation: [],
        traps: [],
        shadowing: [],
      };
    }

    const q = deferredQuery.trim().toLowerCase();
    if (!q) {
      return {
        grammar: ALL_GRAMMAR_LESSONS.slice(0, 4),
        vocab: allVocab.slice(0, 5),
        irregular: IRREGULAR_VERBS.slice(0, 3),
        phrasal: PHRASAL_VERBS.slice(0, 3),
        idioms: IDIOMS_AND_COLLOCATIONS.slice(0, 3),
        families: WORD_FAMILIES.slice(0, 3),
        confusables: CONFUSABLE_PAIRS.slice(0, 3),
        readings: READING_PASSAGES.slice(0, 3),
        writing: WRITING_PROMPTS.slice(0, 3),
        dialogues: DIALOGUE_SCENARIOS.slice(0, 3),
        listening: LISTENING_VIDEOS.slice(0, 3),
        pronunciation: MINIMAL_PAIRS.slice(0, 2),
        traps: PRONUNCIATION_TRAPS.slice(0, 2),
        shadowing: CURATED_SHADOWING.slice(0, 3),
      };
    }

    const grammar = ALL_GRAMMAR_LESSONS.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.cefr.toLowerCase().includes(q)
    ).slice(0, 6);

    const vocab = allVocab
      .filter(
        (v) =>
          v.word.toLowerCase().includes(q) ||
          v.definition.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const aStarts = a.word.toLowerCase().startsWith(q) ? 0 : 1;
        const bStarts = b.word.toLowerCase().startsWith(q) ? 0 : 1;
        return aStarts - bStarts;
      })
      .slice(0, 8);

    const irregular = IRREGULAR_VERBS.filter(
      (v) =>
        v.base.toLowerCase().includes(q) ||
        v.past.toLowerCase().includes(q) ||
        v.participle.toLowerCase().includes(q)
    ).slice(0, 4);

    const phrasal = PHRASAL_VERBS.filter(
      (p) =>
        p.verb.toLowerCase().includes(q) || p.meaning.toLowerCase().includes(q)
    ).slice(0, 4);

    const idioms = IDIOMS_AND_COLLOCATIONS.filter(
      (i) =>
        i.expression.toLowerCase().includes(q) ||
        i.meaning.toLowerCase().includes(q) ||
        i.register.toLowerCase().includes(q)
    ).slice(0, 4);

    const families = WORD_FAMILIES.filter(
      (wf) =>
        wf.root.toLowerCase().includes(q) ||
        wf.noun.toLowerCase().includes(q) ||
        wf.verb.toLowerCase().includes(q) ||
        wf.adjective.toLowerCase().includes(q) ||
        wf.adverb.toLowerCase().includes(q)
    ).slice(0, 4);

    const confusables = CONFUSABLE_PAIRS.filter(
      (c) =>
        c.wordA.toLowerCase().includes(q) ||
        c.wordB.toLowerCase().includes(q) ||
        c.diffSummary.toLowerCase().includes(q)
    ).slice(0, 4);

    const readings = READING_PASSAGES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.topic.toLowerCase().includes(q) ||
        r.cefr.toLowerCase().includes(q)
    ).slice(0, 4);

    const writing = WRITING_PROMPTS.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.genre.toLowerCase().includes(q) ||
        w.cefr.toLowerCase().includes(q)
    ).slice(0, 4);

    const dialogues = DIALOGUE_SCENARIOS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.setting.toLowerCase().includes(q) ||
        d.cefr.toLowerCase().includes(q) ||
        d.partnerRole.toLowerCase().includes(q)
    ).slice(0, 4);

    const pronunciation = MINIMAL_PAIRS.filter(
      (p) =>
        p.wordA.toLowerCase().includes(q) ||
        p.wordB.toLowerCase().includes(q) ||
        p.contrast.toLowerCase().includes(q)
    ).slice(0, 3);

    const traps = PRONUNCIATION_TRAPS.filter(
      (t) =>
        t.word.toLowerCase().includes(q) ||
        t.trap.toLowerCase().includes(q)
    ).slice(0, 3);

    const listening = LISTENING_VIDEOS.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q) ||
        v.cefr.toLowerCase().includes(q)
    ).slice(0, 5);

    const shadowing = CURATED_SHADOWING.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.topic.toLowerCase().includes(q) ||
        s.speaker.toLowerCase().includes(q)
    ).slice(0, 4);

    return {
      grammar,
      vocab,
      irregular,
      phrasal,
      idioms,
      families,
      confusables,
      readings,
      writing,
      dialogues,
      listening,
      pronunciation,
      traps,
      shadowing,
    };
  }, [open, deferredQuery, allVocab]);

  const hasAny =
    results.grammar.length > 0 ||
    results.vocab.length > 0 ||
    results.irregular.length > 0 ||
    results.phrasal.length > 0 ||
    results.idioms.length > 0 ||
    results.families.length > 0 ||
    results.confusables.length > 0 ||
    results.readings.length > 0 ||
    results.writing.length > 0 ||
    results.dialogues.length > 0 ||
    results.listening.length > 0 ||
    results.pronunciation.length > 0 ||
    results.traps.length > 0 ||
    results.shadowing.length > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="quick-search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed inset-0 z-50 overflow-hidden flex items-start justify-center bg-scrim px-2.5 sm:px-4 pt-3 sm:pt-[10vh] pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="Quick offline lookup"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={SNAPPY_SPRING}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 w-full max-w-2xl rounded-2xl border border-rule bg-paper-2 surface-float overflow-hidden flex flex-col max-h-[82vh] sm:max-h-[78vh]"
          >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-rule/80 bg-paper-2">
          <Search className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="flex-1 bg-transparent text-base sm:text-sm text-ink placeholder:text-muted outline-none"
          />
          <kbd className="kbd-cap hidden sm:inline-flex">ESC</kbd>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-muted hover:text-ink hover:bg-paper-3/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto overflow-x-hidden p-4 sm:p-5 space-y-6 bg-paper">
          {!hasAny ? (
            <p className="text-sm text-muted text-center py-10">
              {t('search.noMatch', { query })}
            </p>
          ) : (
            <>
              {/* Grammar Units */}
              {results.grammar.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.grammarUnits')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.grammar.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          onJumpToGrammar(g.id);
                          onClose();
                        }}
                        className="group w-full py-2.5 px-3.5 flex items-center justify-between gap-3 text-left hover:bg-paper/75 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">
                            <span className="font-mono text-xs text-muted mr-2">
                              {String(g.order).padStart(2, '0')}
                            </span>
                            {g.title}
                          </p>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {g.cefr} · {g.category} · {g.questions.length} Qs
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[color,transform] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Vocabulary Entries */}
              {results.vocab.length > 0 && (
                <section className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-xs font-semibold text-muted">
                      {t('search.vocabBank')}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('vocabulary');
                        onClose();
                      }}
                      className="text-xs font-semibold text-accent hover:underline underline-offset-4"
                    >
                      {t('search.openVocab')}
                    </button>
                  </div>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.vocab.map((v) => (
                      <div
                        key={v.id}
                        className="py-2.5 px-3.5 flex items-start justify-between gap-3 hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-ink">{v.word}</span>
                            <span className="font-mono text-xs text-muted">{v.ipa}</span>
                            <span className="text-[11px] text-muted capitalize">
                              {v.pos} · {v.level}
                            </span>
                          </div>
                          <p className="text-xs text-ink-2 mt-0.5 leading-relaxed">
                            {v.definition}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${v.word}. ${v.example}`, { rate: 0.92 })}
                          aria-label={`Pronounce ${v.word}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Irregular & Phrasal Verbs */}
              {(results.irregular.length > 0 || results.phrasal.length > 0) && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.irregularPhrasal')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.irregular.map((v) => (
                      <div
                        key={`irr-${v.base}`}
                        className="py-2.5 px-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-ink">{v.base}</span>
                          <span className="font-mono text-accent mx-2">→ {v.past} → {v.participle}</span>
                          <span className="text-muted hidden sm:inline">({v.meaning})</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${v.base}, ${v.past}, ${v.participle}`, { rate: 0.9 })}
                          aria-label={`Hear ${v.base}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    {results.phrasal.map((p) => (
                      <div
                        key={`pv-${p.verb}`}
                        className="py-2.5 px-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-ink">{p.verb}</span>
                          <span className="text-ink-2 ml-2">{p.meaning}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${p.verb}. ${p.example}`, { rate: 0.92 })}
                          aria-label={`Hear ${p.verb}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Idioms & Collocations */}
              {results.idioms.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.idiomsCollocations')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.idioms.map((item) => (
                      <div
                        key={`idiom-${item.expression}`}
                        className="py-2.5 px-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-ink">{item.expression}</span>
                          <span className="text-ink-2 ml-2">{item.meaning}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${item.expression}. ${item.example}`)}
                          aria-label={`Hear ${item.expression}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Word Families */}
              {results.families.length > 0 && (
                <section className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-xs font-semibold text-muted">
                      {t('search.wordFamilies')}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToReference();
                        onClose();
                      }}
                      className="text-xs font-semibold text-accent hover:underline underline-offset-4"
                    >
                      {t('search.openRefDesk')}
                    </button>
                  </div>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.families.map((wf) => (
                      <div
                        key={wf.id}
                        className="py-2.5 px-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-display font-semibold text-ink">{wf.root}</span>
                          <span className="font-mono text-xs text-accent ml-2">
                            {[wf.noun, wf.verb, wf.adjective, wf.adverb]
                              .filter((f) => f && f !== '—')
                              .join(' · ')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${wf.noun}, ${wf.verb}, ${wf.adjective}. ${wf.example}`)}
                          aria-label={`Hear ${wf.root} family`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Confusable Words */}
              {results.confusables.length > 0 && (
                <section className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-xs font-semibold text-muted">
                      {t('search.confusables')}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToReference();
                        onClose();
                      }}
                      className="text-xs font-semibold text-accent hover:underline underline-offset-4"
                    >
                      {t('search.openRefDesk')}
                    </button>
                  </div>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.confusables.map((pair) => (
                      <div
                        key={pair.id}
                        className="py-2.5 px-3.5 flex items-start justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-semibold text-ink">
                              {pair.wordA} <span className="font-normal text-muted">vs.</span> {pair.wordB}
                            </span>
                            <span className="font-mono text-[11px] text-accent">{pair.cefr}</span>
                          </div>
                          <p className="text-xs text-ink-2 leading-relaxed">{pair.diffSummary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${pair.wordA}. ${pair.exampleA} ${pair.wordB}. ${pair.exampleB}`, { rate: 0.92 })}
                          aria-label={`Hear ${pair.wordA} versus ${pair.wordB}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Graded Reading Articles */}
              {results.readings.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.gradedReading')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.readings.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          onJumpToPractice('reading', r.level);
                          onClose();
                        }}
                        className="group w-full py-2.5 px-3.5 flex items-center justify-between gap-3 text-left hover:bg-paper/75 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{r.title}</p>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {r.cefr} · {r.topic} · {r.readTimeMin} {t('common.min')}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[color,transform] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Guided Writing Prompts */}
              {results.writing.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.guidedWriting')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.writing.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => {
                          onJumpToPractice('writing', w.level);
                          onClose();
                        }}
                        className="group w-full py-2.5 px-3.5 flex items-center justify-between gap-3 text-left hover:bg-paper/75 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{w.title}</p>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {w.cefr} · {w.genre} · {w.minWords}–{w.maxWords} {t('common.words')}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[color,transform] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Real-Life Dialogue Roleplays */}
              {results.dialogues.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.realDialogues')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.dialogues.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          onJumpToPractice('dialogue', d.level);
                          onClose();
                        }}
                        className="group w-full py-2.5 px-3.5 flex items-center justify-between gap-3 text-left hover:bg-paper/75 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{d.title}</p>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {d.cefr} · {d.setting} · {d.partnerRole}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[color,transform] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Pronunciation & Minimal Pairs */}
              {(results.pronunciation.length > 0 || results.traps.length > 0) && (
                <section className="space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-xs font-semibold text-muted">
                      {t('search.pronunciationPairs')}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToReference();
                        onClose();
                      }}
                      className="text-xs font-semibold text-accent hover:underline underline-offset-4"
                    >
                      {t('search.openRefDesk')}
                    </button>
                  </div>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.pronunciation.map((p) => (
                      <div
                        key={p.id}
                        className="py-2.5 px-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-xs text-accent mr-2">{p.contrast}</span>
                          <span className="font-semibold text-ink">
                            {p.wordA} / {p.wordB}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${p.wordA}, ${p.wordB}. ${p.sentence}`)}
                          aria-label={`Hear ${p.wordA} and ${p.wordB}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    {results.traps.map((t) => (
                      <div
                        key={t.word}
                        className="py-2.5 px-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm hover:bg-paper/65 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-ink">{t.word}</span>
                          <span className="font-mono text-xs text-accent mx-2">{t.ipa}</span>
                          <span className="text-muted hidden sm:inline">{t.trap}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(`${t.word}. ${t.example}`)}
                          aria-label={`Hear ${t.word}`}
                          className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl border border-rule bg-paper text-muted hover:text-accent hover:border-accent/60 transition-colors shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Video Listening Comprehension */}
              {results.listening.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.videoListening')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.listening.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          onJumpToListening(v.id, v.level);
                          onClose();
                        }}
                        className="group w-full py-2.5 px-3.5 flex items-center justify-between gap-3 text-left hover:bg-paper/75 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{v.title}</p>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {v.channel} · {v.cefr} · {v.topic} · {v.questions.length} {t('common.qs')}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[color,transform] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Shadowing Talks */}
              {results.shadowing.length > 0 && (
                <section className="space-y-2">
                  <h3 className="text-xs font-semibold text-muted px-1">
                    {t('search.shadowingTalks')}
                  </h3>
                  <div className="rounded-2xl border border-rule/80 bg-paper-2 divide-y divide-rule/70 overflow-hidden">
                    {results.shadowing.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onJumpToShadowing(s.id);
                          onClose();
                        }}
                        className="group w-full py-2.5 px-3.5 flex items-center justify-between gap-3 text-left hover:bg-paper/75 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{s.title}</p>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {s.speaker} · {s.cefr} · {s.topic}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[color,transform] shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 border-t border-rule bg-paper-2 flex items-center justify-between gap-2 text-[11px] text-muted">
          <span>{t('search.footerHint')}</span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="kbd-cap">Esc</kbd>
            <span>{t('search.escClose')}</span>
            <span aria-hidden="true">·</span>
            <kbd className="kbd-cap">⌘K</kbd>
            <span>{t('search.cmdToggle')}</span>
          </span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
