import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { ArrowRight, CheckCircle2, RotateCcw, Volume2, X, XCircle } from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { getTodayKey } from '../hooks/useAppStore';
import type { Level, NavTab, PlacementResult } from '../types';
import { speakText } from '../utils/speech';
import {
  AnimatedProgressFill,
  CelebrationBurst,
  EASE_OUT_EXPO,
  SHEET_SPRING,
  useIsMobile,
  useScrollLock,
} from './MotionPrimitives';
import { useI18n } from '../i18n';

interface PlacementTestModalProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
  onNavigate: (tab: NavTab, presetLevel?: Level) => void;
}

interface DiagnosticQuestion {
  id: string;
  level: Level;
  cefrTag: string;
  skill: 'Grammar' | 'Vocabulary' | 'Usage';
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

const DIAGNOSTIC_ITEMS: DiagnosticQuestion[] = [
  // Beginner A1-A2 (6 items)
  {
    id: 'diag-1',
    level: 'beginner',
    cefrTag: 'A1',
    skill: 'Grammar',
    prompt: 'My sister ___ in an architectural studio downtown.',
    options: ['work', 'works', 'working', 'is work'],
    answerIndex: 1,
    explanation: 'Third-person singular subjects (my sister / she) take -s in the present simple.',
  },
  {
    id: 'diag-2',
    level: 'beginner',
    cefrTag: 'A1',
    skill: 'Grammar',
    prompt: 'There ___ two spare chairs next to the window.',
    options: ['is', 'are', 'be', 'has'],
    answerIndex: 1,
    explanation: 'Use "there are" before plural countable nouns ("two spare chairs").',
  },
  {
    id: 'diag-3',
    level: 'beginner',
    cefrTag: 'A2',
    skill: 'Grammar',
    prompt: 'We ___ the museum yesterday because it closed early.',
    options: ['didn’t visit', 'didn’t visited', 'weren’t visit', 'haven’t visited'],
    answerIndex: 0,
    explanation: 'Past simple negatives use "didn’t + base verb" ("didn’t visit") with finished past time ("yesterday").',
  },
  {
    id: 'diag-4',
    level: 'beginner',
    cefrTag: 'A2',
    skill: 'Vocabulary',
    prompt: 'Could you give me ___ advice about packing for winter?',
    options: ['an', 'many', 'some', 'few'],
    answerIndex: 2,
    explanation: '"Advice" is uncountable in English, so it pairs with "some" rather than "an", "many", or "few".',
  },
  {
    id: 'diag-5',
    level: 'beginner',
    cefrTag: 'A2',
    skill: 'Grammar',
    prompt: 'This train is much ___ than the local bus.',
    options: ['fast', 'more fast', 'faster', 'fastest'],
    answerIndex: 2,
    explanation: 'One-syllable adjectives form comparatives with -er ("faster than").',
  },
  {
    id: 'diag-6',
    level: 'beginner',
    cefrTag: 'A2',
    skill: 'Usage',
    prompt: 'She has lived in Lisbon ___ 2021.',
    options: ['for', 'since', 'from', 'during'],
    answerIndex: 1,
    explanation: 'Use "since" with a specific starting point in time ("since 2021").',
  },

  // Intermediate B1-B2 (6 items)
  {
    id: 'diag-7',
    level: 'intermediate',
    cefrTag: 'B1',
    skill: 'Grammar',
    prompt: 'If I ___ more free evenings, I would join the pottery class.',
    options: ['have', 'had', 'will have', 'would have'],
    answerIndex: 1,
    explanation: 'Second conditionals describe unreal present situations using "If + past simple, ... would + base verb".',
  },
  {
    id: 'diag-8',
    level: 'intermediate',
    cefrTag: 'B1',
    skill: 'Grammar',
    prompt: 'By the time we arrived at the harbor, the ferry ___.',
    options: ['already left', 'has already left', 'had already left', 'was leaving'],
    answerIndex: 2,
    explanation: 'Past perfect ("had left") marks an action completed earlier than another past event.',
  },
  {
    id: 'diag-9',
    level: 'intermediate',
    cefrTag: 'B2',
    skill: 'Usage',
    prompt: 'He still isn’t used to ___ on the left side of the road.',
    options: ['drive', 'driving', 'drove', 'be driven'],
    answerIndex: 1,
    explanation: 'In "be used to", "to" is a preposition, so it must be followed by a gerund ("driving").',
  },
  {
    id: 'diag-10',
    level: 'intermediate',
    cefrTag: 'B2',
    skill: 'Vocabulary',
    prompt: 'The revised schedule should ___ the bottleneck during afternoon check-in.',
    options: ['alleviate', 'hesitate', 'accumulate', 'speculate'],
    answerIndex: 0,
    explanation: '"Alleviate" means to reduce the severity of a problem or difficulty.',
  },
  {
    id: 'diag-11',
    level: 'intermediate',
    cefrTag: 'B2',
    skill: 'Grammar',
    prompt: '___ the heavy fog, all regional flights departed on time.',
    options: ['Although', 'Despite', 'Even though', 'However'],
    answerIndex: 1,
    explanation: '"Despite" is a preposition followed by a noun phrase ("the heavy fog"), whereas "although" needs a clause.',
  },
  {
    id: 'diag-12',
    level: 'intermediate',
    cefrTag: 'B2',
    skill: 'Grammar',
    prompt: 'That email ___ have been sent by Mia; she was on a flight without Wi-Fi.',
    options: ['mustn’t', 'can’t', 'shouldn’t', 'wouldn’t'],
    answerIndex: 1,
    explanation: 'Use "can’t have + past participle" to express logical certainty that something was impossible in the past.',
  },

  // Advanced C1-C2 (6 items)
  {
    id: 'diag-13',
    level: 'advanced',
    cefrTag: 'C1',
    skill: 'Grammar',
    prompt: 'Rarely ___ such unanimous support for a municipal budget proposal.',
    options: [
      'the council has seen',
      'has the council seen',
      'the council saw',
      'did the council saw',
    ],
    answerIndex: 1,
    explanation: 'Negative or restrictive adverbs at the start of a sentence ("Rarely") trigger auxiliary-subject inversion.',
  },
  {
    id: 'diag-14',
    level: 'advanced',
    cefrTag: 'C1',
    skill: 'Grammar',
    prompt: 'Had the engineers detected the valve leak earlier, the shutdown ___.',
    options: [
      'would avoid',
      'would have been avoided',
      'will have avoided',
      'had been avoided',
    ],
    answerIndex: 1,
    explanation: 'Inverted third conditional ("Had + subject + V3") pairs with passive "would have been + V3".',
  },
  {
    id: 'diag-15',
    level: 'advanced',
    cefrTag: 'C1',
    skill: 'Vocabulary',
    prompt: 'Her opening remarks were refreshingly ___, cutting straight to the core dilemma.',
    options: ['redundant', 'incisive', 'tedious', 'ambiguous'],
    answerIndex: 1,
    explanation: '"Incisive" describes sharply clear, direct, and analytical expression.',
  },
  {
    id: 'diag-16',
    level: 'advanced',
    cefrTag: 'C1',
    skill: 'Grammar',
    prompt: 'The committee recommended that the draft policy ___ revised before public release.',
    options: ['is', 'be', 'was', 'being'],
    answerIndex: 1,
    explanation: 'Mandative subjunctive after verbs like "recommend that" uses the bare infinitive ("be").',
  },
  {
    id: 'diag-17',
    level: 'advanced',
    cefrTag: 'C2',
    skill: 'Usage',
    prompt: 'No sooner ___ the announcement than customer inquiries surged.',
    options: [
      'they published',
      'had they published',
      'did they published',
      'they had published',
    ],
    answerIndex: 1,
    explanation: '"No sooner" at the start of a clause requires inversion ("had they published") and correlates with "than".',
  },
  {
    id: 'diag-18',
    level: 'advanced',
    cefrTag: 'C2',
    skill: 'Vocabulary',
    prompt: 'The author dismantles the theory with ___ evidence drawn from three decades of records.',
    options: ['cogent', 'flimsy', 'erratic', 'perfunctory'],
    answerIndex: 0,
    explanation: '"Cogent" means logically clear, convincing, and well-supported.',
  },
];

function computePlacement(answers: Record<string, number>): PlacementResult {
  const breakdown = {
    beginner: { correct: 0, total: 0 },
    intermediate: { correct: 0, total: 0 },
    advanced: { correct: 0, total: 0 },
  };

  let score = 0;
  for (const item of DIAGNOSTIC_ITEMS) {
    breakdown[item.level].total += 1;
    if (answers[item.id] === item.answerIndex) {
      score += 1;
      breakdown[item.level].correct += 1;
    }
  }

  let cefr: PlacementResult['cefr'] = 'A1';
  let recommendedLevel: Level = 'beginner';

  if (score <= 4) {
    cefr = 'A1';
    recommendedLevel = 'beginner';
  } else if (score <= 7) {
    cefr = 'A2';
    recommendedLevel = 'beginner';
  } else if (score <= 10) {
    cefr = 'B1';
    recommendedLevel = 'intermediate';
  } else if (score <= 13) {
    cefr = 'B2';
    recommendedLevel = 'intermediate';
  } else if (score <= 16) {
    cefr = 'C1';
    recommendedLevel = 'advanced';
  } else {
    cefr = 'C2';
    recommendedLevel = 'advanced';
  }

  return {
    cefr,
    recommendedLevel,
    score,
    total: DIAGNOSTIC_ITEMS.length,
    breakdown,
    takenAt: getTodayKey(),
  };
}

export const PlacementTestModal: React.FC<PlacementTestModalProps> = ({
  open,
  onClose,
  store,
  onNavigate,
}) => {
  const { t, levelLabel } = useI18n();
  const isMobile = useIsMobile();
  const dragControls = useDragControls();
  useScrollLock(open);
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [idx, setIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [pickedNow, setPickedNow] = useState<number | null>(null);
  const [result, setResult] = useState<PlacementResult | null>(null);

  useEffect(() => {
    if (open) {
      setStep(store.data.placementResult ? 'result' : 'intro');
      setResult(store.data.placementResult ?? null);
      setIdx(0);
      setAnswers({});
      setPickedNow(null);
    }
  }, [open, store.data.placementResult]);

  const currentItem = DIAGNOSTIC_ITEMS[idx];

  const handleChoose = useCallback(
    (optIdx: number) => {
      if (pickedNow !== null || !currentItem) return;
      setPickedNow(optIdx);
      setAnswers((prev) => ({ ...prev, [currentItem.id]: optIdx }));
    },
    [currentItem, pickedNow]
  );

  const handleNext = useCallback(() => {
    if (pickedNow === null || !currentItem) return;
    const updatedAnswers = { ...answers, [currentItem.id]: pickedNow };
    if (idx + 1 >= DIAGNOSTIC_ITEMS.length) {
      const computed = computePlacement(updatedAnswers);
      setResult(computed);
      store.savePlacementResult(computed);
      setStep('result');
    } else {
      setIdx((i) => i + 1);
      setPickedNow(null);
    }
  }, [answers, currentItem, idx, pickedNow, store]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (step !== 'quiz') return;
      if (pickedNow === null && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleChoose(Number(e.key) - 1);
      } else if (pickedNow !== null && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleChoose, handleNext, onClose, open, pickedNow, step]);

  const recommendationCopy = useMemo(() => {
    if (!result) return '';
    if (result.recommendedLevel === 'beginner') {
      return 'Focus on core present/past tenses, high-frequency everyday vocabulary, and clear A1–A2 shadowing clips to build effortless accuracy.';
    }
    if (result.recommendedLevel === 'intermediate') {
      return 'Strengthen conditionals, perfect tenses, phrasal verbs, and B1–B2 graded reading to bridge the gap toward natural fluency.';
    }
    return 'Sharpen C1–C2 inversion, subjunctive nuance, academic collocations, and Blind Listening shadowing at natural native cadence.';
  }, [result]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="placement-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed inset-0 z-50 overflow-hidden flex items-end sm:items-center justify-center p-0 sm:p-4 bg-scrim backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="CEFR Placement Diagnostic"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            key={isMobile ? 'placement-sheet-mobile' : 'placement-modal-desktop'}
            initial={isMobile ? { y: '100%' } : { opacity: 0, y: 16, scale: 0.965 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={SHEET_SPRING}
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.4 }}
            onDragEnd={(_, info) => {
              if (isMobile && (info.offset.y > 90 || info.velocity.y > 380)) {
                onClose();
              }
            }}
            style={{ willChange: 'transform' }}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto overflow-x-hidden overscroll-contain rounded-t-3xl sm:rounded-2xl border-t sm:border border-rule bg-paper surface-float p-5 sm:p-8 space-y-6 pb-safe"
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
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
          <div>
            <p className="text-xs font-semibold text-accent">
              {t('placement.offlineBadge')}
            </p>
            <h2 className="font-display text-2xl font-bold text-ink mt-0.5">
              {t('placement.title')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* INTRO */}
        {step === 'intro' && (
          <div className="space-y-6">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed">
              {t('placement.subtitle')}
            </p>
            <div className="grid grid-cols-3 gap-3 border-t border-b border-rule py-4 text-center">
              <div>
                <p className="font-display text-2xl font-bold text-ink tabular-nums">18</p>
                <p className="text-xs text-muted mt-0.5">{t('placement.gradedItems')}</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink tabular-nums">~4 {t('common.min')}</p>
                <p className="text-xs text-muted mt-0.5">{t('placement.selfPaced')}</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-accent tabular-nums">A1–C2</p>
                <p className="text-xs text-muted mt-0.5">{t('placement.instantBand')}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-rule bg-paper-2 px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 transition-colors min-h-[44px]"
              >
                {t('placement.maybeLater')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep('quiz');
                  setIdx(0);
                  setAnswers({});
                  setPickedNow(null);
                }}
                className="btn-meadow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold min-h-[44px]"
              >
                <span>{t('placement.startTest')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* QUIZ */}
        {step === 'quiz' && currentItem && (
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-muted tabular-nums">
                <span>
                  {t('placement.questionOf', { cur: idx + 1, total: DIAGNOSTIC_ITEMS.length })} · {currentItem.skill}
                </span>
                <span>{currentItem.cefrTag}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                <AnimatedProgressFill
                  percent={((idx + 1) / DIAGNOSTIC_ITEMS.length) * 100}
                  className="bg-accent"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="space-y-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                    {currentItem.prompt}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const spoken =
                        pickedNow !== null
                          ? currentItem.prompt.replace(
                              '___',
                              currentItem.options[currentItem.answerIndex]
                            )
                          : currentItem.prompt.replace('___', 'blank');
                      speakText(spoken, { rate: 0.92 });
                    }}
                    aria-label="Hear sentence read aloud"
                    className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  {currentItem.options.map((opt, optIdx) => {
                    const answered = pickedNow !== null;
                    let style = 'border-rule bg-paper-2 text-ink hover:border-accent/60';
                    let anim = '';
                    if (answered) {
                      if (optIdx === currentItem.answerIndex) {
                        style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                        anim = 'animate-pop-success';
                      } else if (optIdx === pickedNow) {
                        style = 'border-err bg-err-soft text-err-ink';
                        anim = 'animate-shake-gentle';
                      } else {
                        style = 'border-rule bg-paper-2 opacity-55 text-muted';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleChoose(optIdx)}
                        className={`w-full rounded-xl border px-4 py-3 text-left text-sm sm:text-base transition-colors flex items-center justify-between gap-3 min-h-[48px] ${style} ${anim}`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-paper border border-rule font-mono text-[11px] font-bold text-muted shrink-0">
                            {optIdx + 1}
                          </span>
                          <span>{opt}</span>
                        </span>
                        {answered && optIdx === currentItem.answerIndex && (
                          <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                        )}
                        {answered && optIdx === pickedNow && optIdx !== currentItem.answerIndex && (
                          <XCircle className="w-4 h-4 text-err shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {pickedNow !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="rounded-xl border border-rule bg-paper-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                        {currentItem.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="btn-meadow rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 min-h-[42px]"
                      >
                        {idx + 1 >= DIAGNOSTIC_ITEMS.length ? t('placement.seeResult') : t('common.next')} ↵
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* RESULT */}
        {step === 'result' && result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="space-y-6"
          >
            <div className="relative rounded-2xl border border-rule bg-paper-2 surface-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden">
              <CelebrationBurst active />
              <div className="relative z-10">
                <p className="text-xs font-mono text-muted">
                  {t('placement.yourResult')} · {result.takenAt}
                </p>
                <p className="font-display text-5xl font-bold text-accent mt-1 leading-none">
                  {result.cefr}
                </p>
                <p className="text-xs text-muted mt-2">
                  {t('placement.recommendedTrack')}: <strong className="text-ink">{levelLabel(result.recommendedLevel)}</strong> · {t('common.score')} {result.score}/{result.total}
                </p>
              </div>
              <p className="relative z-10 text-sm text-ink-2 leading-relaxed max-w-sm">
                {recommendationCopy}
              </p>
            </div>

            {/* Band Breakdown */}
            <div className="space-y-3 border-t border-rule pt-4">
              <p className="text-xs font-semibold text-ink">{t('placement.accuracyByTier')}</p>
              {(
                [
                  { key: 'beginner', label: `${levelLabel('beginner')} (A1–A2)` },
                  { key: 'intermediate', label: `${levelLabel('intermediate')} (B1–B2)` },
                  { key: 'advanced', label: `${levelLabel('advanced')} (C1–C2)` },
                ] as const
              ).map((tier) => {
                const stat = result.breakdown[tier.key];
                const pct = Math.round((stat.correct / Math.max(1, stat.total)) * 100);
                return (
                  <div key={tier.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="font-medium text-ink">{tier.label}</span>
                      <span className="font-mono text-muted">
                        {stat.correct}/{stat.total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                      <AnimatedProgressFill percent={pct} className="bg-accent" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Launch Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rule">
              <button
                type="button"
                onClick={() => {
                  setStep('quiz');
                  setIdx(0);
                  setAnswers({});
                  setPickedNow(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink min-h-[40px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('placement.retake')}</span>
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('grammar', result.recommendedLevel);
                  }}
                  className="rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink hover:border-accent/60 min-h-[42px]"
                >
                  {t('placement.openPath', { level: levelLabel(result.recommendedLevel) })}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('vocabulary', result.recommendedLevel);
                  }}
                  className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold min-h-[42px]"
                >
                  <span>{t('placement.startVocab', { level: levelLabel(result.recommendedLevel) })}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
