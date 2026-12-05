import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Headphones,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { GrammarQuestion, ListeningQuestion, VocabItem } from '../types';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { LISTENING_VIDEOS } from '../data/listeningVideos';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { speakText, stopSpeaking } from '../utils/speech';
import {
  AudioWaveBars,
  CelebrationBurst,
  EASE_OUT_EXPO,
  SHEET_SPRING,
  TAB_SPRING,
  useIsMobile,
  useScrollLock,
} from './MotionPrimitives';
import { useI18n } from '../i18n';

interface MistakeNotebookModalProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
}

type MistakeFilter = 'all' | 'grammar' | 'listening' | 'vocab';

interface GrammarMistakeItem {
  kind: 'grammar';
  id: string;
  sourceTitle: string;
  cefr: string;
  question: GrammarQuestion;
}

interface ListeningMistakeItem {
  kind: 'listening';
  id: string;
  sourceTitle: string;
  cefr: string;
  question: ListeningQuestion;
}

interface VocabMistakeItem {
  kind: 'vocab';
  id: string;
  item: VocabItem;
  incorrectCount: number;
  distractors: string[];
}

type DrillItem = GrammarMistakeItem | ListeningMistakeItem | VocabMistakeItem;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MistakeNotebookModal: React.FC<MistakeNotebookModalProps> = ({
  open,
  onClose,
  store,
}) => {
  const {
    data,
    stats,
    recordGrammarAnswer,
    recordListeningAnswer,
    updateVocabProgress,
    logActivity,
  } = store;
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const dragControls = useDragControls();

  const [filter, setFilter] = useState<MistakeFilter>('all');
  const [mode, setMode] = useState<'list' | 'drill'>('list');
  const [drillQueue, setDrillQueue] = useState<DrillItem[]>([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [fixedInDrill, setFixedInDrill] = useState(0);
  const [drillDone, setDrillDone] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const playNoteVoice = (id: string, text: string) => {
    setSpeakingId(id);
    speakText(text, {
      onEnd: () => setSpeakingId((cur) => (cur === id ? null : cur)),
      onError: () => setSpeakingId((cur) => (cur === id ? null : cur)),
    });
  };

  useScrollLock(open);

  useEffect(() => {
    if (!open) {
      stopSpeaking();
      setSpeakingId(null);
      setMode('list');
      setDrillDone(false);
      setSelectedOption(null);
    }
  }, [open]);

  const combinedVocab = useMemo(
    () => [...data.customVocab, ...ALL_VOCABULARY],
    [data.customVocab]
  );

  // Resolve all grammar mistakes
  const grammarMistakes = useMemo<GrammarMistakeItem[]>(() => {
    const missedSet = new Set(data.missedGrammarIds);
    if (missedSet.size === 0) return [];
    const results: GrammarMistakeItem[] = [];
    for (const lesson of ALL_GRAMMAR_LESSONS) {
      for (const q of lesson.questions) {
        if (missedSet.has(q.id)) {
          results.push({
            kind: 'grammar',
            id: q.id,
            sourceTitle: lesson.title,
            cefr: lesson.cefr,
            question: q,
          });
        }
      }
    }
    return results;
  }, [data.missedGrammarIds]);

  // Resolve all listening mistakes
  const listeningMistakes = useMemo<ListeningMistakeItem[]>(() => {
    const missedSet = new Set(data.missedListeningIds);
    if (missedSet.size === 0) return [];
    const results: ListeningMistakeItem[] = [];
    for (const video of LISTENING_VIDEOS) {
      for (const q of video.questions) {
        if (missedSet.has(q.id)) {
          results.push({
            kind: 'listening',
            id: q.id,
            sourceTitle: video.title,
            cefr: video.cefr,
            question: q,
          });
        }
      }
    }
    return results;
  }, [data.missedListeningIds]);

  // Resolve weak vocabulary items
  const vocabMistakes = useMemo<VocabMistakeItem[]>(() => {
    const weakSet = new Set(stats.weakVocabIds);
    if (weakSet.size === 0) return [];
    return combinedVocab
      .filter((v) => weakSet.has(v.id))
      .map((item) => {
        const pool = ALL_VOCABULARY.filter((other) => other.id !== item.id);
        const distractors = shuffle(pool)
          .slice(0, 3)
          .map((d) => d.definition);
        return {
          kind: 'vocab',
          id: item.id,
          item,
          incorrectCount: data.vocabProgress[item.id]?.incorrect ?? 1,
          distractors,
        };
      });
  }, [stats.weakVocabIds, combinedVocab, data.vocabProgress]);

  const allItems: DrillItem[] = useMemo(
    () => [...grammarMistakes, ...listeningMistakes, ...vocabMistakes],
    [grammarMistakes, listeningMistakes, vocabMistakes]
  );

  const visibleItems = useMemo(() => {
    if (filter === 'grammar') return grammarMistakes;
    if (filter === 'listening') return listeningMistakes;
    if (filter === 'vocab') return vocabMistakes;
    return allItems;
  }, [filter, allItems, grammarMistakes, listeningMistakes, vocabMistakes]);

  // Stable options for current vocab drill item
  const currentDrillItem = drillQueue[drillIdx];
  const currentOptions = useMemo(() => {
    if (!currentDrillItem) return { options: [] as string[], answerIndex: 0 };
    if (currentDrillItem.kind === 'grammar' || currentDrillItem.kind === 'listening') {
      return {
        options: currentDrillItem.question.options,
        answerIndex: currentDrillItem.question.answerIndex,
      };
    }
    const mixed = shuffle([currentDrillItem.item.definition, ...currentDrillItem.distractors]);
    return {
      options: mixed,
      answerIndex: mixed.indexOf(currentDrillItem.item.definition),
    };
  }, [currentDrillItem]);

  const handleStartDrill = () => {
    const source = visibleItems.length > 0 ? visibleItems : allItems;
    if (source.length === 0) return;
    setDrillQueue(shuffle(source).slice(0, 10));
    setDrillIdx(0);
    setSelectedOption(null);
    setFixedInDrill(0);
    setDrillDone(false);
    setMode('drill');
  };

  const handlePickDrillOption = (optIdx: number) => {
    if (selectedOption !== null || !currentDrillItem) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === currentOptions.answerIndex;
    if (isCorrect) {
      setFixedInDrill((n) => n + 1);
      logActivity({ xp: 8, minutes: 0.5, questionsAnswered: 1 });
      if (currentDrillItem.kind === 'grammar') {
        recordGrammarAnswer(currentDrillItem.id, true);
      } else if (currentDrillItem.kind === 'listening') {
        recordListeningAnswer(currentDrillItem.id, true);
      } else {
        updateVocabProgress(currentDrillItem.id, { status: 'mastered', isCorrect: true });
      }
    } else {
      logActivity({ xp: 2, minutes: 0.4, questionsAnswered: 1 });
      if (currentDrillItem.kind === 'vocab') {
        updateVocabProgress(currentDrillItem.id, { isCorrect: false });
      }
    }
  };

  const handleNextDrill = () => {
    if (drillIdx + 1 >= drillQueue.length) {
      setDrillDone(true);
    } else {
      setDrillIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (mode === 'drill' && !drillDone && currentDrillItem) {
        if (selectedOption === null && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < currentOptions.options.length) {
            e.preventDefault();
            handlePickDrillOption(idx);
          }
        } else if (selectedOption !== null && e.key === 'Enter') {
          e.preventDefault();
          handleNextDrill();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleMarkItemCleared = (item: DrillItem) => {
    if (item.kind === 'grammar') {
      recordGrammarAnswer(item.id, true);
    } else if (item.kind === 'listening') {
      recordListeningAnswer(item.id, true);
    } else {
      updateVocabProgress(item.id, { status: 'mastered', isCorrect: true });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('mistakes.title')}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-scrim backdrop-blur-xs"
          />

          <motion.div
            initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={SHEET_SPRING}
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 320 }}
            dragElastic={{ top: 0.04, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 500) onClose();
            }}
            className="relative z-10 w-full max-w-2xl max-h-[90dvh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border border-rule bg-paper-2 surface-float"
          >
            {isMobile && (
              <div
                onPointerDown={(e) => dragControls.start(e)}
                className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing touch-none shrink-0"
              >
                <span className="w-10 h-1.5 rounded-full bg-rule" />
              </div>
            )}

            {/* Header */}
            <div className="px-5 sm:px-6 pt-3 sm:pt-5 pb-4 border-b border-rule flex items-start justify-between gap-3 shrink-0">
              <div className="space-y-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs text-warn font-semibold">
                  <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('mistakes.badge')}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink leading-tight">
                  {mode === 'drill' ? t('mistakes.drillTitle') : t('mistakes.title')}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {mode === 'drill' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('list');
                      setSelectedOption(null);
                      setDrillDone(false);
                    }}
                    className="rounded-xl border border-rule bg-paper px-3 py-1.5 text-xs font-bold text-ink hover:border-ink/40 min-h-[36px]"
                  >
                    {t('mistakes.backToList')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('common.close')}
                  className="w-9 h-9 rounded-full border border-rule bg-paper flex items-center justify-center text-muted hover:text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {mode === 'list' ? (
                <>
                  {allItems.length === 0 ? (
                    <div className="py-10 text-center space-y-3">
                      <span className="w-14 h-14 rounded-2xl bg-ok-soft text-ok inline-flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-7 h-7" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {t('mistakes.emptyTitle')}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted max-w-md mx-auto leading-relaxed">
                        {t('mistakes.emptyDesc')}
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Filter Bar + Launch Drill CTA */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-xl border border-rule/80 bg-paper">
                          {(
                            [
                              { id: 'all', label: t('mistakes.filterAll', { count: allItems.length }) },
                              { id: 'grammar', label: t('mistakes.filterGrammar', { count: grammarMistakes.length }) },
                              { id: 'listening', label: t('mistakes.filterListening', { count: listeningMistakes.length }) },
                              { id: 'vocab', label: t('mistakes.filterVocab', { count: vocabMistakes.length }) },
                            ] as const
                          ).map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setFilter(tab.id)}
                              className={`no-press relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors min-h-[32px] ${
                                filter === tab.id
                                  ? 'text-accent-ink'
                                  : 'text-muted hover:text-ink'
                              }`}
                            >
                              {filter === tab.id && (
                                <motion.span
                                  layoutId="mistake-filter-pill"
                                  transition={TAB_SPRING}
                                  className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                                />
                              )}
                              <span className="relative z-10">{tab.label}</span>
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={handleStartDrill}
                          disabled={visibleItems.length === 0}
                          className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold min-h-[38px] disabled:opacity-45"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>{t('mistakes.startDrill', { count: Math.min(10, visibleItems.length) })}</span>
                        </button>
                      </div>

                      {/* Mistake List */}
                      <div className="space-y-3">
                        {visibleItems.map((entry) => {
                          if (entry.kind === 'vocab') {
                            return (
                              <div
                                key={`v-${entry.id}`}
                                className="rounded-2xl border border-rule bg-paper p-4 space-y-2.5"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="space-y-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-accent">
                                        <BookOpen className="w-3 h-3" aria-hidden="true" />
                                        <span>Vocab</span>
                                      </span>
                                      <span aria-hidden="true" className="text-muted">·</span>
                                      <span className="font-display text-base font-bold text-ink">
                                        {entry.item.word}
                                      </span>
                                      <span className="font-mono text-xs text-muted">
                                        {entry.item.ipa}
                                      </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-ink-2">
                                      {entry.item.definition}
                                    </p>
                                    <p className="text-xs text-muted italic">
                                      “{entry.item.example}”
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        playNoteVoice(entry.id, `${entry.item.word}. ${entry.item.example}`)
                                      }
                                      aria-label={t('common.listen')}
                                      className="min-w-[36px] min-h-[36px] rounded-lg border border-rule bg-paper-2 flex items-center justify-center text-accent hover:border-accent"
                                    >
                                      {speakingId === entry.id ? (
                                        <AudioWaveBars active className="text-accent" />
                                      ) : (
                                        <Volume2 className="w-3.5 h-3.5" />
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleMarkItemCleared(entry)}
                                      className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-2.5 py-1.5 text-[11px] font-semibold text-ink hover:border-ok hover:text-ok min-h-[36px]"
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                      <span>{t('mistakes.markCleared')}</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          }

                          const isListening = entry.kind === 'listening';
                          const correctAnswer =
                            entry.question.options[entry.question.answerIndex];
                          return (
                            <div
                              key={`${entry.kind}-${entry.id}`}
                              className="rounded-2xl border border-rule bg-paper p-4 space-y-2.5"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1 min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap font-mono text-[11px]">
                                    <span className="inline-flex items-center gap-1 font-bold text-warn">
                                      {isListening ? (
                                        <Headphones className="w-3 h-3" aria-hidden="true" />
                                      ) : (
                                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                                      )}
                                      <span>{isListening ? 'Listening' : 'Grammar'}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-muted">·</span>
                                    <span className="text-muted">{entry.cefr}</span>
                                    <span aria-hidden="true" className="text-muted">·</span>
                                    <span className="font-sans font-semibold text-muted truncate">
                                      {entry.sourceTitle}
                                    </span>
                                  </div>
                                  <p className="text-sm font-semibold text-ink leading-snug">
                                    {entry.question.prompt}
                                  </p>
                                  <p className="text-xs font-semibold text-ok">
                                    ✓ {correctAnswer}
                                  </p>
                                  <p className="text-xs text-muted leading-relaxed">
                                    {entry.question.explanation}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleMarkItemCleared(entry)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-2.5 py-1.5 text-[11px] font-semibold text-ink hover:border-ok hover:text-ok min-h-[32px] shrink-0"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">{t('mistakes.markCleared')}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </>
              ) : drillDone ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="relative overflow-hidden rounded-2xl border border-rule bg-paper p-6 text-center space-y-4"
                >
                  <CelebrationBurst active={fixedInDrill > 0} />
                  <span className="w-14 h-14 rounded-2xl bg-ok-soft text-ok inline-flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-extrabold text-ink">
                      {t('mistakes.drillCompleteTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted">
                      {t('mistakes.drillCompleteDesc', {
                        fixed: fixedInDrill,
                        total: drillQueue.length,
                        xp: fixedInDrill * 8 + (drillQueue.length - fixedInDrill) * 2,
                      })}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setMode('list')}
                      className="rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-bold text-ink hover:border-ink/40 min-h-[40px]"
                    >
                      {t('mistakes.backToList')}
                    </button>
                    {allItems.length > 0 && (
                      <button
                        type="button"
                        onClick={handleStartDrill}
                        className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold min-h-[40px]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{t('mistakes.startDrill', { count: Math.min(10, allItems.length) })}</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : currentDrillItem ? (
                <div className="space-y-4">
                  {/* Progress indicator */}
                  <div className="flex items-center justify-between text-xs font-mono text-muted tabular-nums">
                    <span>
                      {drillIdx + 1} / {drillQueue.length}
                    </span>
                    <span className="text-ok font-semibold">
                      +{fixedInDrill * 8} XP
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all duration-300"
                      style={{ width: `${Math.round(((drillIdx + 1) / drillQueue.length) * 100)}%` }}
                    />
                  </div>

                  {/* Question Prompt */}
                  <div className="rounded-2xl border border-rule bg-paper p-5 space-y-2.5">
                    {currentDrillItem.kind === 'vocab' ? (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-semibold text-accent">
                            {t('mix.vocabTag')}
                          </span>
                          <button
                            type="button"
                            onClick={() => playNoteVoice(`drill-${currentDrillItem.id}`, currentDrillItem.item.word)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink hover:border-accent min-h-[36px]"
                          >
                            {speakingId === `drill-${currentDrillItem.id}` ? (
                              <AudioWaveBars active className="text-accent" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 text-accent" />
                            )}
                            <span>{t('common.listen')}</span>
                          </button>
                        </div>
                        <p className="font-display text-2xl font-extrabold text-ink">
                          {currentDrillItem.item.word}
                        </p>
                        <p className="text-xs text-muted">{t('mix.chooseMeaning')}</p>
                      </>
                    ) : (
                      <>
                        <span className="text-xs font-mono font-semibold text-warn">
                          {currentDrillItem.kind === 'listening' ? 'Listening' : 'Grammar'} ·{' '}
                          {currentDrillItem.sourceTitle}
                        </span>
                        <p className="text-base font-bold text-ink leading-snug">
                          {currentDrillItem.question.prompt}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Options */}
                  <div className="space-y-2">
                    {currentOptions.options.map((opt, oIdx) => {
                      const answered = selectedOption !== null;
                      const isChosen = selectedOption === oIdx;
                      const isCorrect = oIdx === currentOptions.answerIndex;
                      let cls = 'border-rule bg-paper text-ink hover:border-accent/60';
                      if (answered) {
                        if (isCorrect) {
                          cls = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                        } else if (isChosen) {
                          cls = 'border-err bg-err-soft text-err-ink';
                        } else {
                          cls = 'border-rule bg-paper opacity-50 text-muted';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handlePickDrillOption(oIdx)}
                          className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 min-h-[46px] ${cls}`}
                        >
                          <span>{opt}</span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                          )}
                          {answered && isChosen && !isCorrect && (
                            <XCircle className="w-4 h-4 text-err shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback & Next */}
                  {selectedOption !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl border border-rule bg-paper p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <p className="text-xs text-muted leading-relaxed">
                        {currentDrillItem.kind === 'vocab'
                          ? `“${currentDrillItem.item.example}”`
                          : currentDrillItem.question.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextDrill}
                        className="btn-meadow inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shrink-0 min-h-[38px]"
                      >
                        <span>{t('common.next')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
