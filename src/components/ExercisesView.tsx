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
import { ReadingLabPanel } from './ReadingLabPanel';
import { WritingLabPanel } from './WritingLabPanel';
import { DialogueLabPanel } from './DialogueLabPanel';
import { speakText } from '../utils/speech';

export type DrillType = 'builder' | 'error' | 'cloze' | 'dictation' | 'reading' | 'writing' | 'dialogue';

interface ExercisesViewProps {
  store: AppStore;
  initialLevel?: Level;
  initialDrillType?: DrillType;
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
  initialDrillType = 'builder',
}) => {
  const { data, recordExerciseComplete } = store;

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

  const drillStats = useMemo(
    () => ({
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
    }),
    [
      allBuilderList,
      allClozeList,
      allDictationList,
      allErrorList,
      completedSet,
      data.completedDialogues,
      data.completedReadings,
      data.writingDrafts,
      levelDialogues,
      levelReadings,
      levelWriting,
    ]
  );

  const renderAllDoneCard = (categoryLabel: string) => (
    <div className="max-w-3xl mx-auto rounded-xl border border-rule border-t-2 border-t-accent bg-paper-2 p-8 text-center space-y-3">
      <CheckCircle2 className="w-8 h-8 text-accent mx-auto" />
      <h2 className="text-lg font-bold text-ink">
        All {categoryLabel} drills completed for {level}!
      </h2>
      <p className="text-sm text-muted max-w-md mx-auto">
        Switch off “Uncompleted Only” to review finished items, or advance to another difficulty tier.
      </p>
      <div className="pt-2">
        <button
          type="button"
          onClick={handleToggleHideCompleted}
          className="rounded-[10px] border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 min-h-[40px]"
        >
          Show All Drills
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
            {SENTENCE_BUILDER_EXERCISES.length + ERROR_SPOT_EXERCISES.length + CLOZE_PASSAGE_EXERCISES.length + DICTATION_EXERCISES.length} drills · {READING_PASSAGES.length} reading · {WRITING_PROMPTS.length} writing · {DIALOGUE_SCENARIOS.length} dialogues
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Interactive Practice Lab
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto max-w-full">
          {/* Uncompleted Only Filter */}
          <button
            type="button"
            onClick={handleToggleHideCompleted}
            aria-pressed={hideCompleted}
            className={`px-3.5 py-2 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap min-h-[40px] ${
              hideCompleted
                ? 'border-accent bg-accent-soft text-accent-soft-ink'
                : 'border-rule bg-paper-2 text-ink-2 hover:border-accent/50'
            }`}
          >
            {hideCompleted ? 'Uncompleted Only' : 'Show All'}
          </button>

          {/* Level Segmented Tabs */}
          <div className="inline-flex items-center p-1 rounded-2xl border border-rule bg-paper-2 overflow-x-auto no-scrollbar max-w-full surface-card">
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
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap min-h-[36px] ${
                  level === lvl.id ? 'bg-accent text-accent-ink shadow-xs' : 'text-muted hover:text-ink'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise Mode Selector: horizontal snap strip on mobile, responsive grid on tablet/desktop */}
      <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-7 gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory -mx-3.5 px-3.5 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
        {(
          [
            { id: 'builder', num: '01', title: 'Sentence Builder', desc: 'Natural word order' },
            { id: 'error', num: '02', title: 'Spot the Error', desc: 'Subtle grammar slips' },
            { id: 'cloze', num: '03', title: 'Context Cloze', desc: 'Cohesive passages' },
            { id: 'dictation', num: '04', title: 'Audio Dictation', desc: 'Listen & transcribe' },
            { id: 'reading', num: '05', title: 'Graded Reading', desc: 'Articles & glossary' },
            { id: 'writing', num: '06', title: 'Guided Writing', desc: 'Essays & analyzer' },
            { id: 'dialogue', num: '07', title: 'Real Dialogues', desc: 'Branching roleplay' },
          ] as const
        ).map((tab) => {
          const active = drillType === tab.id;
          const stat = drillStats[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDrillType(tab.id)}
              className={`shrink-0 w-[164px] sm:w-auto snap-start rounded-[20px] border p-3.5 text-left transition-all min-h-[78px] surface-card ${
                active
                  ? 'border-accent bg-accent-soft/75 ring-1 ring-accent/30'
                  : 'border-rule bg-paper-2 hover:border-accent/45'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className={`text-xs sm:text-sm font-bold leading-snug ${active ? 'text-accent-soft-ink' : 'text-ink'}`}>
                  {tab.title}
                </p>
                <span className="font-mono text-[11px] text-muted tabular-nums shrink-0">
                  {stat.done}/{stat.total}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-muted mt-1">{tab.desc}</p>
            </button>
          );
        })}
      </div>

      {/* DRILL 1: SENTENCE BUILDER */}
      {drillType === 'builder' &&
        (currentBuilder ? (
          <div className="max-w-3xl mx-auto rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="capitalize font-mono">
                  Exercise {safeBuilderIdx + 1} / {builderList.length} · {currentBuilder.level} ·{' '}
                  {currentBuilder.topic}
                </span>
                {completedSet.has(currentBuilder.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepBuilder(-1)}
                  aria-label="Previous sentence"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepBuilder(1)}
                  aria-label="Next sentence"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                Tap the phrases in the right order to form an accurate English sentence.
              </h2>
              <p className="text-xs text-muted">Hint: {currentBuilder.hint}</p>
            </div>

            {/* Constructed Sentence Drop Zone */}
            <div className="min-h-[78px] rounded-[10px] border border-dashed border-rule bg-paper p-4 flex flex-wrap items-center gap-2">
              {chosenIndices.length === 0 ? (
                <span className="text-xs text-muted">
                  Select words below to build your sentence...
                </span>
              ) : (
                chosenIndices.map((tokenIdx, pos) => (
                  <button
                    key={`chosen-${tokenIdx}-${pos}`}
                    type="button"
                    disabled={builderChecked}
                    onClick={() =>
                      setChosenIndices((prev) => prev.filter((_, idx) => idx !== pos))
                    }
                    className="rounded-[8px] border border-ink bg-ink px-3 py-1.5 text-sm font-semibold text-paper hover:opacity-90 transition-opacity min-h-[38px]"
                  >
                    {currentBuilder.tokens[tokenIdx]}
                  </button>
                ))
              )}
            </div>

            {/* Available Token Bank */}
            <div className="flex flex-wrap gap-2">
              {currentBuilder.tokens.map((token, idx) => {
                const used = chosenIndices.includes(idx);
                return (
                  <button
                    key={`bank-${idx}`}
                    type="button"
                    disabled={used || builderChecked}
                    onClick={() => setChosenIndices((prev) => [...prev, idx])}
                    className={`rounded-[8px] border px-3.5 py-2 text-sm font-semibold transition-colors min-h-[42px] ${
                      used
                        ? 'border-rule bg-paper-3 text-muted opacity-50'
                        : 'border-rule bg-paper text-ink hover:border-ink/60'
                    }`}
                  >
                    {token}
                  </button>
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
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  disabled={chosenIndices.length !== currentBuilder.tokens.length}
                  onClick={handleCheckBuilder}
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-45 min-h-[44px]"
                >
                  Check Sentence
                </button>
              </div>
            ) : (
              <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      builderCorrect ? 'text-ok' : 'text-err'
                    }`}
                  >
                    {builderCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Spotless syntax (+12 XP)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Correct order: “{currentBuilder.correctSentence}”</span>
                      </>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(currentBuilder.correctSentence, { rate: 0.92 })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-accent" />
                    <span>Listen</span>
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
                      className="rounded-[10px] border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink min-h-[42px]"
                    >
                      Try Again
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => stepBuilder(1)}
                    className="rounded-[10px] border border-ink bg-ink px-5 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                  >
                    Next Sentence <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          renderAllDoneCard('Sentence Builder')
        ))}

      {/* DRILL 2: SPOT THE ERROR */}
      {drillType === 'error' &&
        (currentError ? (
          <div className="max-w-3xl mx-auto rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="capitalize font-mono">
                  Exercise {safeErrorIdx + 1} / {errorList.length} · {currentError.level} ·{' '}
                  {currentError.topic}
                </span>
                {completedSet.has(currentError.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepError(-1)}
                  aria-label="Previous error drill"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepError(1)}
                  aria-label="Next error drill"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                Select the single segment that contains a grammatical mistake.
              </h2>
              <p className="text-xs text-muted hidden sm:block">
                Keyboard tip: Press 1–4 to pick a segment, Enter for next.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentError.segments.map((seg, idx) => {
                const answered = pickedSegment !== null;
                let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                if (answered) {
                  if (idx === currentError.errorIndex) {
                    style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                  } else if (idx === pickedSegment) {
                    style = 'border-err bg-err-soft text-err-ink';
                  } else {
                    style = 'border-rule bg-paper opacity-55 text-muted';
                  }
                }

                return (
                  <button
                    key={`${currentError.id}-${idx}`}
                    type="button"
                    disabled={answered}
                    onClick={() => handlePickError(idx)}
                    className={`rounded-[10px] border px-4 py-4 text-left text-base transition-colors min-h-[54px] flex items-center justify-between gap-3 ${style}`}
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
                  </button>
                );
              })}
            </div>

            {pickedSegment !== null && (
              <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
                <p
                  className={`text-xs font-semibold ${
                    pickedSegment === currentError.errorIndex ? 'text-ok' : 'text-err'
                  }`}
                >
                  {pickedSegment === currentError.errorIndex
                    ? `Sharp eye (+12 XP) — Replace with “${currentError.correction}”`
                    : `The error is in segment ${currentError.errorIndex + 1} — Use “${currentError.correction}”`}
                </p>
                <p className="text-sm text-ink-2 leading-relaxed">{currentError.explanation}</p>
                <button
                  type="button"
                  onClick={() => stepError(1)}
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                >
                  Next Error Drill <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          renderAllDoneCard('Spot the Error')
        ))}

      {/* DRILL 3: CONTEXT CLOZE PASSAGES */}
      {drillType === 'cloze' &&
        (currentCloze ? (
          <div className="max-w-3xl mx-auto rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="capitalize font-mono">
                  Passage {safeClozeIdx + 1} / {clozeList.length} · {currentCloze.level} ·{' '}
                  {currentCloze.topic}
                </span>
                {completedSet.has(currentCloze.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepCloze(-1)}
                  aria-label="Previous passage"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCloze(1)}
                  aria-label="Next passage"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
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
                        aria-label={`Blank ${idx + 1}`}
                        disabled={clozeChecked}
                        value={chosen}
                        onChange={(e) =>
                          setClozeSelections((prev) => ({ ...prev, [idx]: e.target.value }))
                        }
                        className={`mx-1 inline-block rounded-[8px] border px-2.5 py-1 text-sm font-semibold ${
                          isCorrect
                            ? 'border-ok bg-ok-soft text-ok-ink'
                            : isWrong
                              ? 'border-err bg-err-soft text-err-ink'
                              : 'border-rule bg-paper text-ink'
                        }`}
                      >
                        <option value="">Choose...</option>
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
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-45 min-h-[44px]"
                >
                  Check Passage
                </button>
              </div>
            ) : (
              <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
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
                            Blank {idx + 1} ({b.answer}):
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
                    className="rounded-[10px] border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink min-h-[42px]"
                  >
                    Retry Passage
                  </button>
                  <button
                    type="button"
                    onClick={() => stepCloze(1)}
                    className="rounded-[10px] border border-ink bg-ink px-5 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                  >
                    Next Passage <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          renderAllDoneCard('Context Cloze')
        ))}

      {/* DRILL 4: OFFLINE AUDIO DICTATION */}
      {drillType === 'dictation' &&
        (currentDict ? (
          <div className="max-w-3xl mx-auto rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted tabular-nums">
              <div className="flex items-center gap-2">
                <span className="capitalize font-mono">
                  Dictation {safeDictIdx + 1} / {dictationList.length} · {currentDict.level} ·{' '}
                  {currentDict.topic}
                </span>
                {completedSet.has(currentDict.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepDict(-1)}
                  aria-label="Previous dictation"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepDict(1)}
                  aria-label="Next dictation"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper text-ink hover:border-ink/40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-ink">
                Listen closely and type the exact sentence you hear.
              </h2>
              <p className="text-xs text-muted">
                Works 100% offline using your device’s English voice synthesis ·{' '}
                {currentDict.sentence.split(/\s+/).length} words
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakText(currentDict.sentence, { rate: 0.95, accent: dictAccent })}
                  className="inline-flex items-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Play Normal</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakText(currentDict.sentence, { rate: 0.7, accent: dictAccent })}
                  className="inline-flex items-center gap-2 rounded-[10px] border border-rule bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[44px]"
                >
                  <span>Play Slowly (0.7x)</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {/* US/UK Voice Toggle */}
                <div className="inline-flex items-center p-0.5 rounded-[8px] border border-rule bg-paper">
                  {(['en-US', 'en-GB'] as const).map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setDictAccent(a)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-[6px] transition-colors ${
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
                  className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-2 text-xs font-semibold transition-colors min-h-[38px] ${
                    showDictHint
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                  }`}
                >
                  {showDictHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showDictHint ? 'Hide Hint' : 'Letter Hint'}</span>
                </button>
              </div>
            </div>

            {showDictHint && !dictChecked && (
              <div className="rounded-[10px] border border-rule bg-paper px-4 py-3 text-xs font-mono text-ink-2 tracking-wide">
                {buildDictationHint(currentDict.sentence)}
              </div>
            )}

            <div>
              <label htmlFor="dictation-input" className="sr-only">
                Type the sentence you hear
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
                placeholder="Type the spoken sentence here... (Ctrl/⌘ + Enter to check)"
                className="w-full rounded-[10px] border border-rule bg-paper p-4 text-base text-ink placeholder:text-muted"
              />
            </div>

            {!dictChecked ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!dictInput.trim()}
                  onClick={handleCheckDictation}
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-45 min-h-[44px]"
                >
                  Check Transcription
                </button>
              </div>
            ) : (
              dictationDiff && (
                <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        dictationDiff.accuracy >= 80 ? 'text-ok' : 'text-warn'
                      }`}
                    >
                      Word Accuracy: {dictationDiff.accuracy}%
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

                  <p className="text-xs text-muted">Focus note: {currentDict.focusNote}</p>

                  <div className="flex gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDictInput('');
                        setDictChecked(false);
                      }}
                      className="rounded-[10px] border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink min-h-[42px]"
                    >
                      Try Again
                    </button>
                    <button
                      type="button"
                      onClick={() => stepDict(1)}
                      className="rounded-[10px] border border-ink bg-ink px-5 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 min-h-[42px]"
                    >
                      Next Sentence <span className="font-mono text-[11px] opacity-75 ml-1">↵</span>
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          renderAllDoneCard('Audio Dictation')
        ))}

      {/* DRILL 5: GRADED READING COMPREHENSION */}
      {drillType === 'reading' && <ReadingLabPanel store={store} level={level} />}

      {/* DRILL 6: GUIDED WRITING STUDIO */}
      {drillType === 'writing' && <WritingLabPanel store={store} level={level} />}

      {/* DRILL 7: REAL-LIFE DIALOGUE ROLEPLAY STUDIO */}
      {drillType === 'dialogue' && <DialogueLabPanel store={store} level={level} />}
    </div>
  );
};

