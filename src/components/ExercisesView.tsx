import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level } from '../types';
import {
  CLOZE_PASSAGE_EXERCISES,
  DICTATION_EXERCISES,
  ERROR_SPOT_EXERCISES,
  SENTENCE_BUILDER_EXERCISES,
} from '../data/exercises';
import { READING_PASSAGES } from '../data/readingPassages';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import { LISTENING_VIDEOS } from '../data/listeningVideos';
import { ReadingLabPanel } from './ReadingLabPanel';
import { WritingLabPanel } from './WritingLabPanel';
import { DialogueLabPanel } from './DialogueLabPanel';
import { ListeningLabPanel } from './ListeningLabPanel';
import { ExamSimulatorPanel } from './ExamSimulatorPanel';
import { speakText } from '../utils/speech';
import { useI18n } from '../i18n';
import { AnimatePresence, motion } from 'motion/react';
import {
  AudioWaveBars,
  CollapsePanel,
  EASE_OUT_EXPO,
  NATIVE_SHEET_EASE,
  SNAPPY_SPRING,
  TAB_SPRING,
} from './MotionPrimitives';

export type DrillType =
  | 'listening'
  | 'builder'
  | 'error'
  | 'cloze'
  | 'dictation'
  | 'reading'
  | 'writing'
  | 'dialogue'
  | 'exam';

interface ExercisesViewProps {
  store: AppStore;
  initialLevel?: Level;
  initialDrillType?: DrillType;
  initialListeningVideoId?: string;
}

function normalizeWord(w: string): string {
  return w.toLowerCase().replace(/[^a-z0-9']/g, '');
}

function buildDictationHint(sentence: string): string {
  return sentence
    .split(/\s+/)
    .map((word) => {
      const clean = word.replace(/[^a-zA-Z0-9']/g, '');
      if (clean.length <= 2) return word;
      return `${word[0]}${'_'.repeat(Math.min(6, clean.length - 1))}`;
    })
    .join(' ');
}

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  store,
  initialLevel = 'beginner',
  initialDrillType = 'listening',
  initialListeningVideoId,
}) => {
  const { data, recordExerciseComplete } = store;
  const { t, lang, levelLabel } = useI18n();
  const isTr = lang === 'tr';

  const [level, setLevel] = useState<Level>(initialLevel);
  const [drillType, setDrillType] = useState<DrillType>(initialDrillType);
  const [hideCompleted, setHideCompleted] = useState<boolean>(false);

  // Completed lookup set for fast checks
  const completedSet = useMemo(() => new Set(data.completedExercises), [data.completedExercises]);

  // All lists for the active level
  const allBuilderList = useMemo(
    () => SENTENCE_BUILDER_EXERCISES.filter((e) => e.level === level),
    [level]
  );
  const allErrorList = useMemo(
    () => ERROR_SPOT_EXERCISES.filter((e) => e.level === level),
    [level]
  );
  const allClozeList = useMemo(
    () => CLOZE_PASSAGE_EXERCISES.filter((e) => e.level === level),
    [level]
  );
  const allDictationList = useMemo(
    () => DICTATION_EXERCISES.filter((e) => e.level === level),
    [level]
  );

  // Filtered lists when "Uncompleted Only" is active
  const builderList = useMemo(
    () => (hideCompleted ? allBuilderList.filter((e) => !completedSet.has(e.id)) : allBuilderList),
    [allBuilderList, completedSet, hideCompleted]
  );
  const errorList = useMemo(
    () => (hideCompleted ? allErrorList.filter((e) => !completedSet.has(e.id)) : allErrorList),
    [allErrorList, completedSet, hideCompleted]
  );
  const clozeList = useMemo(
    () => (hideCompleted ? allClozeList.filter((e) => !completedSet.has(e.id)) : allClozeList),
    [allClozeList, completedSet, hideCompleted]
  );
  const dictationList = useMemo(
    () => (hideCompleted ? allDictationList.filter((e) => !completedSet.has(e.id)) : allDictationList),
    [allDictationList, completedSet, hideCompleted]
  );

  // 1. Sentence Builder state
  const [builderIdx, setBuilderIdx] = useState<number>(0);
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);
  const [builderChecked, setBuilderChecked] = useState<boolean>(false);

  // 2. Spot the Error state
  const [errorIdx, setErrorIdx] = useState<number>(0);
  const [pickedSegment, setPickedSegment] = useState<number | null>(null);

  // 3. Context Cloze state
  const [clozeIdx, setClozeIdx] = useState<number>(0);
  const [clozeSelections, setClozeSelections] = useState<Record<number, string>>({});
  const [clozeChecked, setClozeChecked] = useState<boolean>(false);

  // 4. Audio Dictation state
  const [dictIdx, setDictIdx] = useState<number>(0);
  const [dictInput, setDictInput] = useState<string>('');
  const [dictChecked, setDictChecked] = useState<boolean>(false);
  const [dictAccent, setDictAccent] = useState<'en-US' | 'en-GB'>('en-US');
  const [showDictHint, setShowDictHint] = useState<boolean>(false);
  const [dictPlaying, setDictPlaying] = useState<'normal' | 'slow' | null>(null);

  const resetAllDrillCursors = () => {
    setBuilderIdx(0);
    setChosenIndices([]);
    setBuilderChecked(false);
    setErrorIdx(0);
    setPickedSegment(null);
    setClozeIdx(0);
    setClozeSelections({});
    setClozeChecked(false);
    setDictIdx(0);
    setDictInput('');
    setDictChecked(false);
    setShowDictHint(false);
  };

  const handleChangeLevel = (next: Level) => {
    setLevel(next);
    resetAllDrillCursors();
  };

  const handleToggleHideCompleted = () => {
    setHideCompleted((v) => !v);
    resetAllDrillCursors();
  };

  // Safe active indices
  const safeBuilderIdx = builderList.length > 0 ? builderIdx % builderList.length : 0;
  const safeErrorIdx = errorList.length > 0 ? errorIdx % errorList.length : 0;
  const safeClozeIdx = clozeList.length > 0 ? clozeIdx % clozeList.length : 0;
  const safeDictIdx = dictationList.length > 0 ? dictIdx % dictationList.length : 0;

  const currentBuilder = builderList[safeBuilderIdx];
  const currentError = errorList[safeErrorIdx];
  const currentCloze = clozeList[safeClozeIdx];
  const currentDict = dictationList[safeDictIdx];

  const stepBuilder = useCallback(
    (delta: number) => {
      if (builderList.length === 0) return;
      setBuilderIdx((i) => (i + delta + builderList.length) % builderList.length);
      setChosenIndices([]);
      setBuilderChecked(false);
    },
    [builderList.length]
  );

  const stepError = useCallback(
    (delta: number) => {
      if (errorList.length === 0) return;
      setErrorIdx((i) => (i + delta + errorList.length) % errorList.length);
      setPickedSegment(null);
    },
    [errorList.length]
  );

  const stepCloze = useCallback(
    (delta: number) => {
      if (clozeList.length === 0) return;
      setClozeIdx((i) => (i + delta + clozeList.length) % clozeList.length);
      setClozeSelections({});
      setClozeChecked(false);
    },
    [clozeList.length]
  );

  const stepDict = useCallback(
    (delta: number) => {
      if (dictationList.length === 0) return;
      setDictIdx((i) => (i + delta + dictationList.length) % dictationList.length);
      setDictInput('');
      setDictChecked(false);
      setShowDictHint(false);
    },
    [dictationList.length]
  );

  const builtSentence = currentBuilder
    ? chosenIndices.map((i) => currentBuilder.tokens[i]).join(' ')
    : '';
  const builderCorrect =
    currentBuilder && builtSentence.trim() === currentBuilder.correctSentence.trim();

  const handleCheckBuilder = () => {
    if (!currentBuilder) return;
    setBuilderChecked(true);
    if (builtSentence.trim() === currentBuilder.correctSentence.trim()) {
      recordExerciseComplete(currentBuilder.id, 12);
    }
  };

  const handlePickError = useCallback(
    (segIdx: number) => {
      if (!currentError || pickedSegment !== null) return;
      setPickedSegment(segIdx);
      if (segIdx === currentError.errorIndex) {
        recordExerciseComplete(currentError.id, 12);
      }
    },
    [currentError, pickedSegment, recordExerciseComplete]
  );

  const handleCheckCloze = () => {
    if (!currentCloze) return;
    setClozeChecked(true);
    const allRight = currentCloze.blanks.every(
      (b, idx) => clozeSelections[idx] === b.answer
    );
    if (allRight) {
      recordExerciseComplete(currentCloze.id, 18);
    }
  };

  const dictationDiff = useMemo(() => {
    if (!currentDict || !dictChecked) return null;
    const expectedWords = currentDict.sentence.split(/\s+/);
    const typedWords = dictInput.trim().split(/\s+/).filter(Boolean);
    const comparisons = expectedWords.map((word, idx) => {
      const typed = typedWords[idx] ?? '';
      const matched = normalizeWord(word) === normalizeWord(typed);
      return { expected: word, typed, matched };
    });
    const matchedCount = comparisons.filter((c) => c.matched).length;
    const accuracy = Math.round((matchedCount / expectedWords.length) * 100);
    return { comparisons, accuracy };
  }, [currentDict, dictChecked, dictInput]);

  const handleCheckDictation = () => {
    if (!currentDict) return;
    setDictChecked(true);
    const expected = currentDict.sentence.split(/\s+/).map(normalizeWord);
    const typed = dictInput.trim().split(/\s+/).filter(Boolean).map(normalizeWord);
    const matched = expected.filter((w, i) => w === typed[i]).length;
    if (matched / expected.length >= 0.8) {
      recordExerciseComplete(currentDict.id, 15);
    }
  };

  // Keyboard shortcuts for Practice Lab (1-4 in Spot the Error, Enter to advance after checking)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isTextInput) return;

      if (drillType === 'error' && currentError) {
        if (pickedSegment === null && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < currentError.segments.length) {
            e.preventDefault();
            handlePickError(idx);
          }
        } else if (pickedSegment !== null && e.key === 'Enter') {
          e.preventDefault();
          stepError(1);
        }
      } else if (drillType === 'builder' && builderChecked && e.key === 'Enter') {
        e.preventDefault();
        stepBuilder(1);
      } else if (drillType === 'cloze' && clozeChecked && e.key === 'Enter') {
        e.preventDefault();
        stepCloze(1);
      } else if (drillType === 'dictation' && dictChecked && e.key === 'Enter') {
        e.preventDefault();
        stepDict(1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    builderChecked,
    clozeChecked,
    currentError,
    dictChecked,
    drillType,
    handlePickError,
    pickedSegment,
    stepBuilder,
    stepCloze,
    stepDict,
    stepError,
  ]);

  const levelReadings = useMemo(
    () => READING_PASSAGES.filter((r) => r.level === level),
    [level]
  );

  const levelWriting = useMemo(
    () => WRITING_PROMPTS.filter((w) => w.level === level),
    [level]
  );

  const levelDialogues = useMemo(
    () => DIALOGUE_SCENARIOS.filter((d) => d.level === level),
    [level]
  );

  const levelListening = useMemo(
    () => LISTENING_VIDEOS.filter((v) => v.level === level),
    [level]
  );

  const drillStats = useMemo(
    () => ({
      listening: {
        done: levelListening.filter((v) => data.listeningProgress[v.id]?.completed).length,
        total: levelListening.length,
      },
      builder: {
        done: allBuilderList.filter((e) => completedSet.has(e.id)).length,
        total: allBuilderList.length,
      },
      error: {
        done: allErrorList.filter((e) => completedSet.has(e.id)).length,
        total: allErrorList.length,
      },
      cloze: {
        done: allClozeList.filter((e) => completedSet.has(e.id)).length,
        total: allClozeList.length,
      },
      dictation: {
        done: allDictationList.filter((e) => completedSet.has(e.id)).length,
        total: allDictationList.length,
      },
      reading: {
        done: levelReadings.filter((r) => data.completedReadings.includes(r.id)).length,
        total: levelReadings.length,
      },
      writing: {
        done: levelWriting.filter((w) => data.writingDrafts[w.id]?.completed).length,
        total: levelWriting.length,
      },
      dialogue: {
        done: levelDialogues.filter((d) => data.completedDialogues.includes(d.id)).length,
        total: levelDialogues.length,
      },
      exam: {
        done: data.examHistory.length,
        total: Math.max(4, data.examHistory.length),
      },
    }),
    [
      allBuilderList,
      allClozeList,
      allDictationList,
      allErrorList,
      completedSet,
      data.completedDialogues,
      data.completedReadings,
      data.examHistory.length,
      data.listeningProgress,
      data.writingDrafts,
      levelDialogues,
      levelListening,
      levelReadings,
      levelWriting,
    ]
  );

  const renderAllDoneCard = (categoryLabel: string) => (
    <div className="max-w-3xl mx-auto rounded-2xl border border-rule bg-paper-2 surface-card p-8 text-center space-y-3">
      <CheckCircle2 className="w-8 h-8 text-accent mx-auto" />
      <h2 className="text-lg font-bold text-ink">
        {t('practice.allDoneTitle', { category: categoryLabel, level: levelLabel(level) })}
      </h2>
      <p className="text-sm text-muted max-w-md mx-auto">
        {t('practice.allDoneDesc')}
      </p>
      <div className="pt-2">
        <button
          type="button"
          onClick={handleToggleHideCompleted}
          className="rounded-xl border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 min-h-[40px]"
        >
          {t('practice.showAllDrills')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-rule">
        <div className="space-y-1">
          <p className="font-mono text-[11px] sm:text-xs text-muted">
            {t('practice.metaBar', {
              videos: LISTENING_VIDEOS.length,
              drills:
                SENTENCE_BUILDER_EXERCISES.length +
                ERROR_SPOT_EXERCISES.length +
                CLOZE_PASSAGE_EXERCISES.length +
                DICTATION_EXERCISES.length,
              readings: READING_PASSAGES.length,
              writings: WRITING_PROMPTS.length,
              dialogues: DIALOGUE_SCENARIOS.length,
            })}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            {t('practice.title')}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto max-w-full">
          {/* Uncompleted Only Filter */}
          <button
            type="button"
            onClick={handleToggleHideCompleted}
            aria-pressed={hideCompleted}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap min-h-[38px] ${
              hideCompleted
                ? 'border-accent bg-accent-soft text-accent-soft-ink'
                : 'border-rule bg-paper-2 text-ink-2 hover:border-accent/50'
            }`}
          >
            {hideCompleted ? t('common.uncompletedOnly') : t('common.showAll')}
          </button>

          {/* Level Segmented Tabs */}
          <div className="inline-flex items-center p-1 rounded-xl border border-rule/75 bg-paper-3/65 overflow-x-auto no-scrollbar max-w-full">
            {(
              [
                { id: 'beginner', label: 'A1–A2' },
                { id: 'intermediate', label: 'B1–B2' },
                { id: 'advanced', label: 'C1–C2' },
              ] as const
            ).map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => handleChangeLevel(lvl.id)}
                className={`no-press relative px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[32px] ${
                  level === lvl.id ? 'text-accent-ink font-semibold' : 'text-muted hover:text-ink'
                }`}
              >
                {level === lvl.id && (
                  <motion.span
                    layoutId="practice-level-pill"
                    transition={TAB_SPRING}
                    className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                  />
                )}
                <span className="relative z-10">{lvl.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise Mode Selector: horizontal snap strip on mobile, balanced 3×3 studio grid on desktop */}
      <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
        {(
          [
            {
              id: 'exam',
              title: isTr ? 'Sınav Simülatörü' : 'Exam Simulator',
              desc: isTr ? 'Süreli IELTS · TOEFL · YDS denemesi' : 'Timed IELTS · TOEFL · YDS mocks',
            },
            { id: 'listening', title: t('practice.modeListening'), desc: t('practice.modeListeningDesc') },
            { id: 'builder', title: t('practice.modeBuilder'), desc: t('practice.modeBuilderDesc') },
            { id: 'error', title: t('practice.modeError'), desc: t('practice.modeErrorDesc') },
            { id: 'cloze', title: t('practice.modeCloze'), desc: t('practice.modeClozeDesc') },
            { id: 'dictation', title: t('practice.modeDictation'), desc: t('practice.modeDictationDesc') },
            { id: 'reading', title: t('practice.modeReading'), desc: t('practice.modeReadingDesc') },
            { id: 'writing', title: t('practice.modeWriting'), desc: t('practice.modeWritingDesc') },
            { id: 'dialogue', title: t('practice.modeDialogue'), desc: t('practice.modeDialogueDesc') },
          ] as const
        ).map((tab) => {
          const active = drillType === tab.id;
          const stat = drillStats[tab.id];
          const pct = stat.total > 0 ? Math.min(100, Math.round((stat.done / stat.total) * 100)) : 0;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDrillType(tab.id)}
              className={`no-press relative shrink-0 w-[196px] sm:w-auto snap-start rounded-2xl border px-4 py-3.5 text-left transition-colors min-h-[82px] surface-interactive overflow-hidden flex flex-col justify-between ${
                active
                  ? 'border-accent/70 bg-accent-soft/70 ring-1 ring-accent/25'
                  : 'border-rule bg-paper-2 hover:border-accent/45'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="practice-mode-bar"
                  transition={TAB_SPRING}
                  className="absolute inset-x-4 top-0 h-[2.5px] rounded-b-full bg-accent"
                />
              )}
              <div className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className={`text-sm font-semibold leading-snug truncate ${active ? 'text-accent-soft-ink' : 'text-ink'}`}>
                    {tab.title}
                  </p>
                  <span className="font-mono text-[11px] font-medium text-muted tabular-nums shrink-0">
                    {stat.done}/{stat.total}
                  </span>
                </div>
                <p className="text-xs text-muted line-clamp-1">{tab.desc}</p>
              </div>
              <div className="mt-3 h-1 w-full rounded-full bg-paper-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-200 ease-out ${
                    pct >= 100 ? 'bg-ok' : 'bg-accent'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <motion.div
        key={`${drillType}-${level}`}
        initial={{ opacity: 0.2, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.14, ease: NATIVE_SHEET_EASE }}
      >
      {/* DRILL 1: SENTENCE BUILDER */}
      {drillType === 'builder' &&
        (currentBuilder ? (
          <div className="max-w-3xl mx-auto rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="font-mono">
                  {t('practice.exerciseNum', { cur: safeBuilderIdx + 1, total: builderList.length })} · {levelLabel(currentBuilder.level)} ·{' '}
                  {currentBuilder.topic}
                </span>
                {completedSet.has(currentBuilder.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('common.done')}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepBuilder(-1)}
                  aria-label={t('common.previous')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepBuilder(1)}
                  aria-label={t('common.next')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{ width: `${Math.max(3, Math.round(((safeBuilderIdx + 1) / Math.max(1, builderList.length)) * 100))}%` }}
                className="h-full rounded-full bg-accent transition-[width] duration-200 ease-out"
              />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                {t('practice.builderPrompt')}
              </h2>
              <p className="text-xs text-muted">{t('common.hint')}: {currentBuilder.hint}</p>
            </div>

            {/* Constructed Sentence Drop Zone */}
            <div className="min-h-[78px] rounded-2xl border border-dashed border-rule bg-paper p-4 flex flex-wrap items-center gap-2">
              {chosenIndices.length === 0 ? (
                <span className="text-xs text-muted">
                  {t('practice.builderDropHint')}
                </span>
              ) : (
                <AnimatePresence initial={false}>
                  {chosenIndices.map((tokenIdx, pos) => (
                    <motion.button
                      key={`chosen-${tokenIdx}-${pos}`}
                      layout
                      initial={{ opacity: 0, scale: 0.85, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      whileTap={{ scale: 0.94 }}
                      transition={SNAPPY_SPRING}
                      type="button"
                      disabled={builderChecked}
                      onClick={() =>
                        setChosenIndices((prev) => prev.filter((_, idx) => idx !== pos))
                      }
                      className="no-press rounded-xl border border-ink bg-ink px-3 py-1.5 text-sm font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px] shadow-xs"
                    >
                      {currentBuilder.tokens[tokenIdx]}
                    </motion.button>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Available Token Bank */}
            <div className="flex flex-wrap gap-2">
              {currentBuilder.tokens.map((token, idx) => {
                const used = chosenIndices.includes(idx);
                return (
                  <motion.button
                    key={`bank-${idx}`}
                    type="button"
                    whileHover={used || builderChecked ? undefined : { y: -2 }}
                    whileTap={used || builderChecked ? undefined : { scale: 0.94 }}
                    transition={SNAPPY_SPRING}
                    disabled={used || builderChecked}
                    onClick={() => setChosenIndices((prev) => [...prev, idx])}
                    className={`no-press rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors min-h-[42px] ${
                      used
                        ? 'border-rule bg-paper-3 text-muted opacity-40 scale-95'
                        : 'border-rule bg-paper text-ink hover:border-accent/70 shadow-2xs'
                    }`}
                  >
                    {token}
                  </motion.button>
                );
              })}
            </div>

            {!builderChecked ? (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setChosenIndices([])}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-ink min-h-[40px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('common.clear')}</span>
                </button>
                <button
                  type="button"
                  disabled={chosenIndices.length !== currentBuilder.tokens.length}
                  onClick={handleCheckBuilder}
                  className="btn-meadow rounded-xl px-6 py-2.5 text-sm font-bold disabled:opacity-45 min-h-[44px]"
                >
                  {t('practice.checkSentence')}
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className={`rounded-2xl border p-4 space-y-3 ${
                  builderCorrect
                    ? 'border-ok/40 bg-ok-soft/40 animate-pop-success'
                    : 'border-err/40 bg-err-soft/40 animate-shake-gentle'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      builderCorrect ? 'text-ok' : 'text-err'
                    }`}
                  >
                    {builderCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t('practice.spotlessSyntax')}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>{t('practice.correctOrder', { sentence: currentBuilder.correctSentence })}</span>
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(currentBuilder.correctSentence, { rate: 0.92 })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-accent" />
                    <span>{t('common.listen')}</span>
                  </button>
                </div>
                <p className="text-sm text-ink-2 leading-relaxed">{currentBuilder.explanation}</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {!builderCorrect && (
                    <button
                      type="button"
                      onClick={() => {
                        setChosenIndices([]);
                        setBuilderChecked(false);
                      }}
                      className="rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[42px]"
                    >
                      {t('common.retry')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => stepBuilder(1)}
                    className="rounded-xl border border-ink bg-ink px-5 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                  >
                    {t('practice.nextSentence')} <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          renderAllDoneCard(t('practice.modeBuilder'))
        ))}

      {/* DRILL 2: SPOT THE ERROR */}
      {drillType === 'error' &&
        (currentError ? (
          <div className="max-w-3xl mx-auto rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="font-mono">
                  {t('practice.exerciseNum', { cur: safeErrorIdx + 1, total: errorList.length })} · {levelLabel(currentError.level)} ·{' '}
                  {currentError.topic}
                </span>
                {completedSet.has(currentError.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('common.done')}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepError(-1)}
                  aria-label={t('common.previous')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepError(1)}
                  aria-label={t('common.next')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{ width: `${Math.max(3, Math.round(((safeErrorIdx + 1) / Math.max(1, errorList.length)) * 100))}%` }}
                className="h-full rounded-full bg-accent transition-all duration-300"
              />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                {t('practice.errorPrompt')}
              </h2>
              <p className="text-xs text-muted hidden sm:block">
                {t('practice.errorKeyTip')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentError.segments.map((seg, idx) => {
                const answered = pickedSegment !== null;
                let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                if (answered) {
                  if (idx === currentError.errorIndex) {
                    style = 'border-ok bg-ok-soft text-ok-ink font-semibold animate-pop-success';
                  } else if (idx === pickedSegment) {
                    style = 'border-err bg-err-soft text-err-ink animate-shake-gentle';
                  } else {
                    style = 'border-rule bg-paper opacity-55 text-muted';
                  }
                }

                return (
                  <motion.button
                    key={`${currentError.id}-${idx}`}
                    type="button"
                    whileHover={answered ? undefined : { y: -2 }}
                    whileTap={answered ? undefined : { scale: 0.98 }}
                    transition={SNAPPY_SPRING}
                    disabled={answered}
                    onClick={() => handlePickError(idx)}
                    className={`no-press rounded-2xl border px-4 py-4 text-left text-base transition-colors min-h-[54px] flex items-center justify-between gap-3 ${style}`}
                  >
                    <span>
                      <span className="font-mono text-xs text-muted mr-2">
                        {idx + 1}.
                      </span>
                      {seg}
                    </span>
                    {answered && idx === currentError.errorIndex && (
                      <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                    )}
                    {answered && idx === pickedSegment && idx !== currentError.errorIndex && (
                      <XCircle className="w-4 h-4 text-err shrink-0" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {pickedSegment !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="rounded-2xl border border-rule bg-paper p-4 space-y-3"
              >
                <p
                  className={`text-xs font-semibold ${
                    pickedSegment === currentError.errorIndex ? 'text-ok' : 'text-err'
                  }`}
                >
                  {pickedSegment === currentError.errorIndex
                    ? t('practice.errorCorrect', { correction: currentError.correction })
                    : t('practice.errorWrong', {
                        num: currentError.errorIndex + 1,
                        correction: currentError.correction,
                      })}
                </p>
                <p className="text-sm text-ink-2 leading-relaxed">{currentError.explanation}</p>
                <button
                  type="button"
                  onClick={() => stepError(1)}
                  className="rounded-xl border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                >
                  {t('practice.nextError')} <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                </button>
              </motion.div>
            )}
          </div>
        ) : (
          renderAllDoneCard(t('practice.modeError'))
        ))}

      {/* DRILL 3: CONTEXT CLOZE PASSAGES */}
      {drillType === 'cloze' &&
        (currentCloze ? (
          <div className="max-w-3xl mx-auto rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="font-mono">
                  {t('practice.passageNum', { cur: safeClozeIdx + 1, total: clozeList.length })} · {levelLabel(currentCloze.level)} ·{' '}
                  {currentCloze.topic}
                </span>
                {completedSet.has(currentCloze.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('common.done')}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepCloze(-1)}
                  aria-label={t('common.previous')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCloze(1)}
                  aria-label={t('common.next')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{ width: `${Math.max(3, Math.round(((safeClozeIdx + 1) / Math.max(1, clozeList.length)) * 100))}%` }}
                className="h-full rounded-full bg-accent transition-all duration-300"
              />
            </div>

            <h2 className="font-display text-2xl font-semibold text-ink">{currentCloze.title}</h2>

            <p className="text-base text-ink leading-[2.15]">
              {currentCloze.parts.map((part, idx) => {
                const blank = currentCloze.blanks[idx];
                const chosen = clozeSelections[idx] ?? '';
                const isCorrect = clozeChecked && chosen === blank?.answer;
                const isWrong = clozeChecked && chosen !== blank?.answer;

                return (
                  <React.Fragment key={`part-${idx}`}>
                    <span>{part}</span>
                    {blank && (
                      <select
                        aria-label={t('practice.blankNum', { num: idx + 1 })}
                        disabled={clozeChecked}
                        value={chosen}
                        onChange={(e) =>
                          setClozeSelections((prev) => ({ ...prev, [idx]: e.target.value }))
                        }
                        className={`mx-1 inline-block rounded-lg border px-2.5 py-1 text-sm font-semibold ${
                          isCorrect
                            ? 'border-ok bg-ok-soft text-ok-ink'
                            : isWrong
                              ? 'border-err bg-err-soft text-err-ink'
                              : 'border-rule bg-paper text-ink'
                        }`}
                      >
                        <option value="">{t('practice.chooseOption')}</option>
                        {blank.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}
                  </React.Fragment>
                );
              })}
            </p>

            {!clozeChecked ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={Object.keys(clozeSelections).length < currentCloze.blanks.length}
                  onClick={handleCheckCloze}
                  className="btn-meadow rounded-xl px-6 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  {t('practice.checkPassage')}
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-rule bg-paper p-4 space-y-3">
                <ul className="space-y-2 text-xs sm:text-sm">
                  {currentCloze.blanks.map((b, idx) => {
                    const ok = clozeSelections[idx] === b.answer;
                    return (
                      <li key={`exp-${idx}`} className="flex items-start gap-2">
                        {ok ? (
                          <CheckCircle2 className="w-4 h-4 text-ok mt-0.5 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-err mt-0.5 shrink-0" />
                        )}
                        <span className="text-ink-2">
                          <strong className="text-ink">
                            {t('practice.blankNum', { num: idx + 1 })} ({b.answer}):
                          </strong>{' '}
                          {b.explanation}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setClozeSelections({});
                      setClozeChecked(false);
                    }}
                    className="rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[42px]"
                  >
                    {t('practice.retryPassage')}
                  </button>
                  <button
                    type="button"
                    onClick={() => stepCloze(1)}
                    className="rounded-xl border border-ink bg-ink px-5 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                  >
                    {t('practice.nextPassage')} <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          renderAllDoneCard(t('practice.modeCloze'))
        ))}

      {/* DRILL 4: OFFLINE AUDIO DICTATION */}
      {drillType === 'dictation' &&
        (currentDict ? (
          <div className="max-w-3xl mx-auto rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="font-mono">
                  {t('practice.dictationNum', { cur: safeDictIdx + 1, total: dictationList.length })} · {levelLabel(currentDict.level)} ·{' '}
                  {currentDict.topic}
                </span>
                {completedSet.has(currentDict.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('common.done')}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepDict(-1)}
                  aria-label={t('common.previous')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepDict(1)}
                  aria-label={t('common.next')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border border-rule bg-paper text-ink hover:border-accent/60 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{ width: `${Math.max(3, Math.round(((safeDictIdx + 1) / Math.max(1, dictationList.length)) * 100))}%` }}
                className="h-full rounded-full bg-accent transition-all duration-300"
              />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                {t('practice.dictationPrompt')}
              </h2>
              <p className="text-xs text-muted">
                {t('practice.dictationSub', { count: currentDict.sentence.split(/\s+/).length })}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDictPlaying('normal');
                    speakText(currentDict.sentence, {
                      rate: 0.95,
                      accent: dictAccent,
                      onEnd: () => setDictPlaying(null),
                      onError: () => setDictPlaying(null),
                    });
                  }}
                  className="btn-meadow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  {dictPlaying === 'normal' ? <AudioWaveBars active /> : <Volume2 className="w-4 h-4" />}
                  <span>{t('practice.playNormal')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDictPlaying('slow');
                    speakText(currentDict.sentence, {
                      rate: 0.7,
                      accent: dictAccent,
                      onEnd: () => setDictPlaying(null),
                      onError: () => setDictPlaying(null),
                    });
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors min-h-[44px] ${
                    dictPlaying === 'slow'
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink hover:border-accent/60'
                  }`}
                >
                  {dictPlaying === 'slow' && <AudioWaveBars active className="text-accent" />}
                  <span>{t('practice.playSlowly')}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {/* US/UK Voice Toggle */}
                <div className="inline-flex items-center p-0.5 rounded-xl border border-rule bg-paper">
                  {(['en-US', 'en-GB'] as const).map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setDictAccent(a)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                        dictAccent === a ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {a === 'en-US' ? 'US' : 'UK'}
                    </button>
                  ))}
                </div>

                {/* First-Letter Hint Toggle */}
                <button
                  type="button"
                  onClick={() => setShowDictHint((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
                    showDictHint
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {showDictHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showDictHint ? t('practice.hideHint') : t('practice.letterHint')}</span>
                </button>
              </div>
            </div>

            <CollapsePanel open={showDictHint && !dictChecked}>
              <div className="rounded-xl border border-rule bg-paper px-4 py-3 text-xs font-mono text-ink-2 tracking-wide">
                {buildDictationHint(currentDict.sentence)}
              </div>
            </CollapsePanel>

            <div>
              <label htmlFor="dictation-input" className="sr-only">
                {t('practice.dictationPrompt')}
              </label>
              <textarea
                id="dictation-input"
                rows={3}
                disabled={dictChecked}
                value={dictInput}
                onChange={(e) => setDictInput(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && dictInput.trim() && !dictChecked) {
                    e.preventDefault();
                    handleCheckDictation();
                  }
                }}
                placeholder={t('practice.dictationPlaceholder')}
                className="w-full rounded-xl border border-rule bg-paper p-4 text-base text-ink placeholder:text-muted"
              />
            </div>

            {!dictChecked ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!dictInput.trim()}
                  onClick={handleCheckDictation}
                  className="btn-meadow rounded-full px-6 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  {t('practice.checkTranscription')}
                </button>
              </div>
            ) : (
              dictationDiff && (
                <div className="rounded-xl border border-rule bg-paper p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        dictationDiff.accuracy >= 80 ? 'text-ok' : 'text-warn'
                      }`}
                    >
                      {t('practice.wordAccuracy', { pct: dictationDiff.accuracy })}
                      {dictationDiff.accuracy >= 80 ? ' (+15 XP)' : ''}
                    </span>
                  </div>

                  {/* Word-by-word visual diff */}
                  <p className="text-sm sm:text-base leading-relaxed flex flex-wrap gap-1.5">
                    {dictationDiff.comparisons.map((c, i) => (
                      <span
                        key={`diff-${i}`}
                        className={
                          c.matched
                            ? 'text-ok font-semibold'
                            : 'text-err underline decoration-wavy underline-offset-4 font-semibold'
                        }
                      >
                        {c.expected}
                      </span>
                    ))}
                  </p>

                  <p className="text-xs text-muted">{t('practice.focusNote')}: {currentDict.focusNote}</p>

                  <div className="flex gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDictInput('');
                        setDictChecked(false);
                      }}
                      className="rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink min-h-[42px]"
                    >
                      {t('common.retry')}
                    </button>
                    <button
                      type="button"
                      onClick={() => stepDict(1)}
                      className="rounded-xl border border-ink bg-ink px-5 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                    >
                      {t('practice.nextDictation')} <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          renderAllDoneCard(t('practice.modeDictation'))
        ))}

      {/* DRILL 0: YOUTUBE VIDEO LISTENING COMPREHENSION */}
      {drillType === 'listening' && (
        <ListeningLabPanel
          store={store}
          level={level}
          hideCompleted={hideCompleted}
          initialVideoId={initialListeningVideoId}
        />
      )}

      {/* DRILL 5: GRADED READING COMPREHENSION */}
      {drillType === 'reading' && <ReadingLabPanel store={store} level={level} />}

      {/* DRILL 6: GUIDED WRITING STUDIO */}
      {drillType === 'writing' && <WritingLabPanel store={store} level={level} />}

      {/* DRILL 7: REAL-LIFE DIALOGUE ROLEPLAY STUDIO */}
      {drillType === 'dialogue' && <DialogueLabPanel store={store} level={level} />}

      {/* DRILL 8: TIMED MOCK EXAM SIMULATOR (IELTS / TOEFL / YDS) */}
      {drillType === 'exam' && (
        <ExamSimulatorPanel
          store={store}
          initialLevel={level}
          onJumpToDrill={(mode, nextLevel) => {
            setLevel(nextLevel);
            setDrillType(mode);
          }}
        />
      )}
      </motion.div>
    </div>
  );
};

