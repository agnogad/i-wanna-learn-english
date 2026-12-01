import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  Bookmark,
  CheckCircle2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sun,
  Timer,
  Volume2,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { getTodayKey } from '../hooks/useAppStore';
import type { Level, NavTab } from '../types';
import { ALL_VOCABULARY, VOCAB_COUNTS } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS, TOTAL_GRAMMAR_QUESTIONS } from '../data/grammar';
import { CURATED_SHADOWING } from '../data/shadowing';
import { READING_PASSAGES } from '../data/readingPassages';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import {
  CLOZE_PASSAGE_EXERCISES,
  DICTATION_EXERCISES,
  ERROR_SPOT_EXERCISES,
  SENTENCE_BUILDER_EXERCISES,
} from '../data/exercises';
import { PWAInstallButton } from './PWAInstallButton';
import { speakText } from '../utils/speech';

interface DashboardViewProps {
  store: AppStore;
  onNavigate: (tab: NavTab, presetLevel?: Level) => void;
  onJumpToGrammar: (lessonId: string) => void;
  onJumpToReference: () => void;
  onJumpToPractice: (mode: 'reading' | 'writing' | 'dialogue', level: Level) => void;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  onOpenPlacement: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  store,
  onNavigate,
  onJumpToGrammar,
  onJumpToReference,
  onJumpToPractice,
  onOpenSettings,
  onOpenSearch,
  onOpenPlacement,
}) => {
  const { data, stats, toggleTheme, updateVocabProgress, logActivity } = store;
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(6);

  // Local Focus Sprint Timer state (5 / 10 / 15 / 25 min)
  const [sprintPresetMin, setSprintPresetMin] = useState<number>(10);
  const [sprintSecondsLeft, setSprintSecondsLeft] = useState<number>(10 * 60);
  const [sprintRunning, setSprintRunning] = useState<boolean>(false);
  const [sprintNotice, setSprintNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!sprintRunning) return;
    const id = window.setInterval(() => {
      setSprintSecondsLeft((prev) => {
        if (prev <= 1) {
          setSprintRunning(false);
          const xpEarned = sprintPresetMin * 3;
          logActivity({ xp: xpEarned, minutes: sprintPresetMin });
          setSprintNotice(`Focus sprint complete! +${sprintPresetMin} min & +${xpEarned} XP logged.`);
          return sprintPresetMin * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [sprintRunning, sprintPresetMin, logActivity]);

  const handleSelectSprintMinutes = (mins: number) => {
    setSprintRunning(false);
    setSprintPresetMin(mins);
    setSprintSecondsLeft(mins * 60);
    setSprintNotice(null);
  };

  const formattedSprintTime = `${String(Math.floor(sprintSecondsLeft / 60)).padStart(2, '0')}:${String(
    sprintSecondsLeft % 60
  ).padStart(2, '0')}`;

  // Deterministic Word of the Day rotating daily offline
  const wordOfTheDay = useMemo(() => {
    const key = getTodayKey();
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    return ALL_VOCABULARY[hash % ALL_VOCABULARY.length];
  }, []);

  const wotdProgress = data.vocabProgress[wordOfTheDay.id];
  const wotdBookmarked = Boolean(wotdProgress?.bookmarked);

  const smartAction = useMemo(() => {
    if (stats.dueVocabCount > 0) {
      return {
        label: `Review ${stats.dueVocabCount} due ${stats.dueVocabCount === 1 ? 'word' : 'words'}`,
        tab: 'vocabulary' as NavTab,
      };
    }
    if (stats.missedGrammarCount > 0) {
      return {
        label: `Clear ${stats.missedGrammarCount} missed grammar ${stats.missedGrammarCount === 1 ? 'item' : 'items'}`,
        tab: 'grammar' as NavTab,
      };
    }
    return {
      label: 'Start a study session',
      tab: 'vocabulary' as NavTab,
    };
  }, [stats.dueVocabCount, stats.missedGrammarCount]);

  // Locally computed Focus & Weak-Spot Radar (zero servers, pure local progress signals)
  const focusRadar = useMemo(() => {
    const items: {
      id: string;
      tag: string;
      title: string;
      detail: string;
      cta: string;
      onClick: () => void;
    }[] = [];

    const preferredLevel: Level = data.placementResult?.recommendedLevel ?? 'beginner';

    // 1. Lowest-scoring attempted grammar unit below 85%
    const weakUnit = Object.entries(data.grammarProgress)
      .filter(([, p]) => p.attempts > 0 && p.bestScore < 85)
      .sort((a, b) => a[1].bestScore - b[1].bestScore)[0];
    if (weakUnit) {
      const lesson = ALL_GRAMMAR_LESSONS.find((l) => l.id === weakUnit[0]);
      if (lesson) {
        items.push({
          id: `radar-g-${lesson.id}`,
          tag: `Grammar · ${weakUnit[1].bestScore}% best`,
          title: `Strengthen Unit ${String(lesson.order).padStart(2, '0')}: ${lesson.title}`,
          detail: `Revisit the rules and retake the ${lesson.questions.length}-question test to pass 85%.`,
          cta: 'Review Unit',
          onClick: () => onJumpToGrammar(lesson.id),
        });
      }
    }

    // 2. Spaced-repetition vocabulary due queue
    if (stats.dueVocabCount > 0) {
      items.push({
        id: 'radar-srs',
        tag: `SRS Queue · ${stats.dueVocabCount} due`,
        title: 'Clear today’s spaced-repetition flashcards',
        detail: 'Recall words scheduled for today before memory decay sets in.',
        cta: 'Review Words',
        onClick: () => onNavigate('vocabulary'),
      });
    }

    // 3. Unfinished writing draft
    const unfinishedDraft = Object.values(data.writingDrafts).find(
      (d) => !d.completed && d.wordCount > 0
    );
    if (unfinishedDraft) {
      const prompt = WRITING_PROMPTS.find((w) => w.id === unfinishedDraft.promptId);
      if (prompt) {
        items.push({
          id: `radar-w-${prompt.id}`,
          tag: `Writing Draft · ${unfinishedDraft.wordCount}/${prompt.minWords} words`,
          title: `Finish “${prompt.title}”`,
          detail: `Your local draft is saved. Add ${Math.max(0, prompt.minWords - unfinishedDraft.wordCount)} more words to complete it.`,
          cta: 'Resume Draft',
          onClick: () => onJumpToPractice('writing', prompt.level),
        });
      }
    }

    // 4. Next uncompleted real-life dialogue at preferred level
    const nextDialogue =
      DIALOGUE_SCENARIOS.find(
        (d) => d.level === preferredLevel && !data.completedDialogues.includes(d.id)
      ) ?? DIALOGUE_SCENARIOS.find((d) => !data.completedDialogues.includes(d.id));
    if (nextDialogue && items.length < 3) {
      items.push({
        id: `radar-d-${nextDialogue.id}`,
        tag: `Roleplay · ${nextDialogue.cefr}`,
        title: `Practice “${nextDialogue.title}”`,
        detail: `${nextDialogue.setting} — respond naturally across ${nextDialogue.turns.length} interactive turns.`,
        cta: 'Start Dialogue',
        onClick: () => onJumpToPractice('dialogue', nextDialogue.level),
      });
    }

    // 5. Next uncompleted graded reading article
    const nextReading =
      READING_PASSAGES.find(
        (r) => r.level === preferredLevel && !data.completedReadings.includes(r.id)
      ) ?? READING_PASSAGES.find((r) => !data.completedReadings.includes(r.id));
    if (nextReading && items.length < 3) {
      items.push({
        id: `radar-r-${nextReading.id}`,
        tag: `Reading · ${nextReading.cefr}`,
        title: `Read “${nextReading.title}”`,
        detail: `Measure your reading speed (WPM) and inspect key vocabulary in context.`,
        cta: 'Open Article',
        onClick: () => onJumpToPractice('reading', nextReading.level),
      });
    }

    // 6. Word Families & Reference Desk fallback
    if (items.length < 3) {
      items.push({
        id: 'radar-ref',
        tag: 'Reference Desk · Morphology',
        title: 'Drill Word Families & Irregular Forms',
        detail: 'Switch smoothly between noun, verb, adjective, and adverb forms in real sentences.',
        cta: 'Open Reference',
        onClick: onJumpToReference,
      });
    }

    return items.slice(0, 3);
  }, [
    data.placementResult,
    data.grammarProgress,
    data.writingDrafts,
    data.completedDialogues,
    data.completedReadings,
    stats.dueVocabCount,
    onJumpToGrammar,
    onJumpToPractice,
    onJumpToReference,
    onNavigate,
  ]);

  const totalExercises =
    SENTENCE_BUILDER_EXERCISES.length +
    ERROR_SPOT_EXERCISES.length +
    CLOZE_PASSAGE_EXERCISES.length +
    DICTATION_EXERCISES.length;

  const totalShadowing = CURATED_SHADOWING.length + data.customShadowing.length;

  const levelBreakdown = useMemo(() => {
    const levels: { key: Level; label: string; cefr: string }[] = [
      { key: 'beginner', label: 'Beginner', cefr: 'A1–A2' },
      { key: 'intermediate', label: 'Intermediate', cefr: 'B1–B2' },
      { key: 'advanced', label: 'Advanced', cefr: 'C1–C2' },
    ];

    return levels.map((lvl) => {
      const words = ALL_VOCABULARY.filter((w) => w.level === lvl.key);
      const wordsMastered = words.filter((w) => data.vocabProgress[w.id]?.status === 'mastered').length;
      const wordsLearning = words.filter((w) => data.vocabProgress[w.id]?.status === 'learning').length;

      const grammar = ALL_GRAMMAR_LESSONS.filter((g) => g.level === lvl.key);
      const grammarDone = grammar.filter((g) => data.grammarProgress[g.id]?.completed).length;

      const levelExIds = [
        ...SENTENCE_BUILDER_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
        ...ERROR_SPOT_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
        ...CLOZE_PASSAGE_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
        ...DICTATION_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
      ];
      const exDone = levelExIds.filter((id) => data.completedExercises.includes(id)).length;

      const overallPct = Math.round(
        ((wordsMastered / Math.max(1, words.length)) * 0.4 +
          (grammarDone / Math.max(1, grammar.length)) * 0.4 +
          (exDone / Math.max(1, levelExIds.length)) * 0.2) *
          100
      );

      return {
        ...lvl,
        totalWords: words.length,
        wordsMastered,
        wordsLearning,
        totalGrammar: grammar.length,
        grammarDone,
        totalExercises: levelExIds.length,
        exDone,
        overallPct,
      };
    });
  }, [data.vocabProgress, data.grammarProgress, data.completedExercises]);

  const maxChartXp = Math.max(data.reminder.dailyGoalXp, ...stats.last7Days.map((d) => d.xp), 20);
  const goalLinePct = Math.min(100, Math.round((data.reminder.dailyGoalXp / maxChartXp) * 100));
  const inspectedDay = stats.last7Days[selectedDayIndex] ?? stats.last7Days[6];

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - stats.dailyGoalPct / 100);
  const dailyGoalReached = stats.todayActivity.xp >= data.reminder.dailyGoalXp;

  const dailyRoutine = useMemo(
    () => [
      {
        id: 'rt-vocab',
        step: '01',
        title: 'Vocabulary recall',
        target: `${Math.min(stats.todayActivity.vocabReviewed, 5)} / 5 words reviewed`,
        done: stats.todayActivity.vocabReviewed >= 5,
        tab: 'vocabulary' as NavTab,
      },
      {
        id: 'rt-grammar',
        step: '02',
        title: 'Grammar & quiz drills',
        target: `${Math.min(stats.todayActivity.questionsAnswered, 5)} / 5 questions answered`,
        done: stats.todayActivity.questionsAnswered >= 5,
        tab: 'grammar' as NavTab,
      },
      {
        id: 'rt-shadow',
        step: '03',
        title: 'Spoken shadowing',
        target: `${Math.min(stats.todayActivity.shadowingLines, 3)} / 3 lines spoken`,
        done: stats.todayActivity.shadowingLines >= 3,
        tab: 'shadowing' as NavTab,
      },
      {
        id: 'rt-goal',
        step: '04',
        title: 'Hit daily XP target',
        target: `${Math.min(stats.todayActivity.xp, data.reminder.dailyGoalXp)} / ${data.reminder.dailyGoalXp} XP`,
        done: dailyGoalReached,
        tab: 'exercises' as NavTab,
      },
    ],
    [stats.todayActivity, data.reminder.dailyGoalXp, dailyGoalReached]
  );

  const moduleShelf: {
    tab: NavTab;
    num: string;
    title: string;
    detail: string;
    meta: string;
  }[] = [
    {
      tab: 'vocabulary',
      num: '01',
      title: 'Vocabulary & Quizzes',
      detail: 'Flashcards, audio pronunciation, and 4 offline quiz modes including spelling',
      meta: `${VOCAB_COUNTS.all.toLocaleString()} words`,
    },
    {
      tab: 'grammar',
      num: '02',
      title: 'Grammar Curriculum & Reference',
      detail: `Structured A1–C2 lessons, timed exams, pronunciation lab, and ${TOTAL_GRAMMAR_QUESTIONS} test items`,
      meta: `${ALL_GRAMMAR_LESSONS.length} units`,
    },
    {
      tab: 'shadowing',
      num: '03',
      title: 'Shadowing Studio',
      detail: 'Curated YouTube talks, offline voice synthesis, and self-recorder',
      meta: `${totalShadowing} talks`,
    },
    {
      tab: 'exercises',
      num: '04',
      title: 'Practice, Reading, Writing & Dialogues',
      detail: `${totalExercises} drills, ${READING_PASSAGES.length} articles, ${WRITING_PROMPTS.length} writing prompts, and ${DIALOGUE_SCENARIOS.length} interactive roleplay dialogues`,
      meta: `${totalExercises + READING_PASSAGES.length + WRITING_PROMPTS.length + DIALOGUE_SCENARIOS.length} items`,
    },
  ];

  return (
    <div className="space-y-10 md:space-y-12">
      {/* Editorial Broadsheet Masthead + Operational Utility Ribbon */}
      <section className="editorial-double-rule pb-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs text-muted tabular-nums">
              IWLE · I Wanna Learn English · {VOCAB_COUNTS.all.toLocaleString()} words · {ALL_GRAMMAR_LESSONS.length} grammar units · Stored locally
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-display font-semibold text-ink leading-[1.05]">
              Build <em className="italic font-medium text-accent">lasting English fluency</em> at your own pace.
            </h1>
            <p className="text-base text-ink-2 max-w-[60ch] leading-relaxed">
              Practice spoken shadowing, expand active vocabulary through spaced recall, and master every English grammar structure privately on this device.
            </p>
          </div>

          <div className="surface-card inline-flex flex-wrap items-center gap-1 rounded-[12px] border border-rule bg-paper-2 p-1 shrink-0">
            <button
              type="button"
              onClick={onOpenPlacement}
              className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap min-h-[38px] ${
                data.placementResult
                  ? 'bg-accent-soft text-accent-soft-ink'
                  : 'text-ink hover:bg-paper'
              }`}
            >
              <Award className="w-3.5 h-3.5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                {data.placementResult ? `CEFR ${data.placementResult.cefr}` : 'CEFR Level Check'}
              </span>
            </button>

            <span className="hidden sm:block w-px h-4 bg-rule" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-[8px] px-3 py-2 text-xs font-semibold text-ink hover:bg-paper transition-colors whitespace-nowrap min-h-[38px]"
            >
              <Search className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span>Lookup</span>
              <kbd className="hidden sm:inline-flex kbd-cap">⌘K</kbd>
            </button>

            <span className="hidden sm:block w-px h-4 bg-rule" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={data.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-semibold text-ink hover:bg-paper transition-colors whitespace-nowrap min-h-[38px]"
            >
              {data.theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <span className="hidden sm:block w-px h-4 bg-rule" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-semibold text-ink hover:bg-paper transition-colors whitespace-nowrap min-h-[38px]"
            >
              <Bell className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span className="tabular-nums">
                {data.reminder.enabled ? data.reminder.time : 'Reminder'}
              </span>
            </button>

            <PWAInstallButton variant="subtle" />
          </div>
        </div>
      </section>

      {/* Primary Focal Anchor: Daily Target Well + Ruled Module Launch Shelf */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Daily Progress Plate on paper-2 well */}
        <div className="lg:col-span-5 rounded-[14px] border border-rule border-t-2 border-t-ink bg-paper-2 surface-card p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold text-ink">Today’s study target</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  dailyGoalReached ? 'text-accent font-medium' : 'text-muted'
                }`}
              >
                {dailyGoalReached ? 'Target reached' : `${stats.streak}d streak`}
              </span>
            </div>

          <div className="flex items-center gap-6">
            <div className="relative w-28 h-28 shrink-0">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  strokeWidth="7"
                  fill="none"
                  stroke="var(--color-rule)"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  stroke="var(--color-accent)"
                  className="transition-[stroke-dashoffset] duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl font-bold text-ink tabular-nums leading-none">
                  {stats.dailyGoalPct}%
                </span>
                <span className="text-[11px] text-muted mt-1">Daily goal</span>
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-ink leading-tight">
                {dailyGoalReached
                  ? 'Daily goal complete'
                  : `${data.reminder.dailyGoalXp - stats.todayActivity.xp} XP left today`}
              </h2>
              <p className="text-sm text-ink-2 tabular-nums">
                {stats.todayActivity.xp} / {data.reminder.dailyGoalXp} XP · {Math.round(stats.todayActivity.minutes)} min studied
              </p>
              <p className="text-xs text-muted font-mono tabular-nums pt-0.5">
                {stats.streak} {stats.streak === 1 ? 'day' : 'days'} streak · {stats.totalXp.toLocaleString()} total XP
              </p>
            </div>
          </div>

            <div className="pt-4 border-t border-rule flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate(smartAction.tab)}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 active:scale-[0.99] transition-all min-h-[44px]"
              >
                <span>{smartAction.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4 min-h-[40px] px-1"
              >
                Adjust target
              </button>
            </div>
          </div>

          {/* Compact Focus Sprint Timer */}
          <div className="pt-4 border-t border-rule space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Timer className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Focus sprint timer</span>
              </span>
              <div className="flex items-center gap-1">
                {[5, 10, 15, 25].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => handleSelectSprintMinutes(mins)}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-mono tabular-nums transition-colors ${
                      sprintPresetMin === mins
                        ? 'border-ink bg-ink text-paper'
                        : 'border-rule bg-paper text-muted hover:text-ink'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-[10px] border border-rule bg-paper px-3.5 py-2">
              <span className="font-mono text-lg font-bold text-ink tabular-nums">
                {formattedSprintTime}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSprintNotice(null);
                    setSprintRunning((r) => !r);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-ink bg-ink px-3 py-1.5 text-xs font-semibold text-paper hover:opacity-90 min-h-[34px]"
                >
                  {sprintRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{sprintRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectSprintMinutes(sprintPresetMin)}
                  aria-label="Reset timer"
                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-rule bg-paper-2 text-muted hover:text-ink"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {sprintNotice && (
              <p className="text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-lg px-3 py-1.5">
                {sprintNotice}
              </p>
            )}
          </div>
        </div>

        {/* Right: Hallmark Ink Ruled Study Shelf */}
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between pb-2.5">
            <h2 className="text-sm font-semibold text-ink">Study modules</h2>
            <span className="text-xs text-muted">Choose a desk to begin</span>
          </div>
          <div className="border-t border-ink divide-y divide-rule">
            {moduleShelf.map((item) => (
              <button
                key={item.tab}
                type="button"
                onClick={() => onNavigate(item.tab)}
                className="no-press group w-full py-4 flex items-center justify-between gap-4 text-left hover:bg-paper-2/70 transition-colors px-2 -mx-2 rounded-lg"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-xs text-muted tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-ink group-hover:text-accent transition-colors truncate">
                      {item.title}
                    </p>
                    <p className="text-xs sm:text-sm text-muted truncate mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-ink-2 tabular-nums hidden sm:inline">
                    {item.meta}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            ))}
          </div>

          {/* Today's 4-Step Fluency Routine */}
          <div className="mt-7 pt-5 border-t border-rule space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-ink">Today’s fluency routine</h3>
              <span className="font-mono text-xs text-muted tabular-nums">
                {dailyRoutine.filter((r) => r.done).length} / {dailyRoutine.length} complete
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {dailyRoutine.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.tab, data.placementResult?.recommendedLevel)}
                  className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 text-left transition-colors ${
                    item.done
                      ? 'border-accent bg-accent-soft/55'
                      : 'border-rule bg-paper-2 hover:border-ink/40'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-bold ${
                        item.done ? 'text-accent-soft-ink' : 'text-ink'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-muted mr-1.5">{item.step}</span>
                      {item.title}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5 tabular-nums">{item.target}</p>
                  </div>
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${item.done ? 'text-accent' : 'text-rule'}`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Ruled Stat Ledger (Hallmark Ink: big figures in plain ink, zero icon tiles) */}
      <section aria-label="Study metrics">
        <div className="border-t border-ink border-b border-b-rule grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-rule">
          <div className="py-5 pr-4 lg:px-5 lg:first:pl-0">
            <p className="text-xs text-muted whitespace-nowrap">Vocabulary mastered</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
              {stats.masteredVocab}
              <span className="text-base font-normal text-muted"> / {VOCAB_COUNTS.all}</span>
            </p>
            <p className="mt-1.5 text-xs text-muted tabular-nums">
              {stats.learningVocab} in review · {stats.vocabAccuracy}% accuracy
            </p>
          </div>

          <div className="py-5 pl-4 lg:px-5">
            <p className="text-xs text-muted whitespace-nowrap">Grammar units</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
              {stats.completedGrammar}
              <span className="text-base font-normal text-muted"> / {ALL_GRAMMAR_LESSONS.length}</span>
            </p>
            <p className="mt-1.5 text-xs text-muted tabular-nums">
              {stats.avgGrammarScore > 0 ? `${stats.avgGrammarScore}% avg best score` : 'Take any unit test'}
            </p>
          </div>

          <div className="py-5 pr-4 lg:px-5">
            <p className="text-xs text-muted whitespace-nowrap">Speaking, reading, writing & drills</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
              {stats.completedShadowingCount +
                stats.completedExercisesCount +
                stats.completedReadingsCount +
                stats.completedWritingCount +
                stats.completedDialoguesCount}
              <span className="text-base font-normal text-muted">
                {' '}/ {totalShadowing + totalExercises + READING_PASSAGES.length + WRITING_PROMPTS.length + DIALOGUE_SCENARIOS.length}
              </span>
            </p>
            <p className="mt-1.5 text-xs text-muted tabular-nums">
              {stats.completedShadowingCount} talks · {stats.completedDialoguesCount} dialogues · {stats.completedReadingsCount} articles · {stats.completedWritingCount} essays
            </p>
          </div>

          <div className="py-5 pl-4 lg:px-5 lg:last:pr-0">
            <p className="text-xs text-muted whitespace-nowrap">Total study effort</p>
            <p className="mt-2 font-display text-3xl font-bold text-accent tabular-nums">
              {stats.totalMinutes}
              <span className="text-base font-normal text-muted"> min</span>
            </p>
            <p className="mt-1.5 text-xs text-muted tabular-nums">
              {stats.totalQuestions} questions answered
            </p>
          </div>
        </div>
      </section>

      {/* Focus & Weak-Spot Radar (Locally Personalised Next Steps) */}
      <section className="space-y-3" aria-label="Recommended next steps">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-ink">Recommended next steps</h2>
            <p className="text-xs text-muted mt-0.5">
              Generated locally from your quiz scores, spaced-repetition queue, and saved drafts.
            </p>
          </div>
          <span className="font-mono text-xs text-muted capitalize">
            Track: {data.placementResult ? `CEFR ${data.placementResult.cefr}` : 'Self-paced'}
          </span>
        </div>

        <div className="border-t border-ink divide-y divide-rule">
          {focusRadar.map((item, idx) => (
            <div
              key={item.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-xs text-muted tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-accent">{item.tag}</p>
                  <p className="text-sm sm:text-base font-semibold text-ink mt-0.5">{item.title}</p>
                  <p className="text-xs text-muted mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={item.onClick}
                className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink/45 transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <span>{item.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Word of the Day — Curated Editorial Lexicon Specimen Plate */}
      <section className="rounded-[14px] border border-rule bg-paper-2 surface-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[210px] bg-paper-3 overflow-hidden">
          <img
            src="/src/assets/images/editorial_lexicon_desk_1796060337354.jpg"
            alt="Open English reference dictionary and deep teal fountain pen in warm natural desk light"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:h-full dark:brightness-[0.82] dark:contrast-[1.06]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-mono text-white/90">
            <span>Daily Lexicon Specimen</span>
            <span>{getTodayKey()}</span>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3 min-w-0">
            <p className="font-mono text-xs text-muted capitalize">
              <span className="text-accent font-medium">Word of the Day</span>
              {' · '}
              {wordOfTheDay.level} · {wordOfTheDay.pos} · {wordOfTheDay.category}
            </p>
            <div className="flex items-baseline gap-3.5 flex-wrap">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                {wordOfTheDay.word}
              </h2>
              <span className="font-mono text-sm text-muted">{wordOfTheDay.ipa}</span>
            </div>
            <p className="text-sm sm:text-base text-ink leading-relaxed max-w-[60ch]">
              {wordOfTheDay.definition}
            </p>
            <p className="font-display italic text-sm sm:text-base text-ink-2 leading-relaxed pt-2 border-t border-rule max-w-[60ch]">
              “{wordOfTheDay.example}”
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText(`${wordOfTheDay.word}. ${wordOfTheDay.example}`, { rate: 0.92 })
                }
                className="inline-flex items-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 transition-opacity min-h-[40px]"
              >
                <Volume2 className="w-4 h-4" />
                <span>Pronounce Word & Example</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updateVocabProgress(wordOfTheDay.id, { bookmarked: !wotdBookmarked })
                }
                aria-label={wotdBookmarked ? 'Remove bookmark' : 'Bookmark word of the day'}
                className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-xs font-semibold transition-colors min-h-[40px] ${
                  wotdBookmarked
                    ? 'border-accent bg-accent-soft text-accent-soft-ink'
                    : 'border-rule bg-paper text-ink hover:border-ink/40'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={wotdBookmarked ? 'currentColor' : 'none'} />
                <span>{wotdBookmarked ? 'Saved' : 'Bookmark'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('vocabulary')}
              className="text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4 min-h-[36px]"
            >
              Explore full lexicon
            </button>
          </div>
        </div>
      </section>

      {/* Two-Column Analytics: 7-Day Activity & Ruled CEFR Index */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 7-Day Study Activity Chart */}
        <div className="lg:col-span-7 rounded-[14px] border border-rule bg-paper-2 surface-card p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-ink">7-day study activity</h2>
              <p className="text-xs text-muted mt-1">
                Select any day to inspect XP, study minutes, and answers logged.
              </p>
            </div>
            <div className="text-right tabular-nums">
              <p className="font-mono text-sm font-medium text-ink">
                {inspectedDay.isToday ? 'Today' : inspectedDay.date} · {inspectedDay.xp} XP
              </p>
              <p className="text-xs text-muted mt-0.5">
                {inspectedDay.minutes} min · {inspectedDay.vocabReviewed} words · {inspectedDay.questionsAnswered} answers
              </p>
            </div>
          </div>

          <div className="relative mt-8 pt-4">
            {/* Dashed Daily Goal reference line */}
            <div
              style={{ bottom: `calc(28px + ${goalLinePct * 1.12}px)` }}
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-accent/55"
              aria-hidden="true"
            />

            <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-44">
              {stats.last7Days.map((day, idx) => {
                const heightPct = day.xp === 0 ? 6 : Math.max(10, Math.round((day.xp / maxChartXp) * 100));
                const goalMet = day.xp >= data.reminder.dailyGoalXp;
                const isSelected = idx === selectedDayIndex;

                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => setSelectedDayIndex(idx)}
                    className="group flex flex-col items-center justify-end h-full gap-2 rounded-md"
                  >
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {day.xp > 0 ? day.xp : '·'}
                    </span>
                    <div className="w-full max-w-[44px] h-28 flex items-end rounded-lg bg-paper border border-rule-2 p-1">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-[5px] transition-all duration-150 ${
                          day.xp === 0
                            ? 'bg-paper-3'
                            : goalMet
                              ? 'bg-accent'
                              : 'bg-ink/75'
                        } ${isSelected ? 'ring-2 ring-offset-2 ring-accent ring-offset-paper' : ''}`}
                      />
                    </div>
                    <span
                      className={`text-xs ${
                        isSelected ? 'text-ink font-semibold' : 'text-muted'
                      }`}
                    >
                      {day.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 28-Day Consistency Heatmap */}
          <div className="mt-5 pt-4 border-t border-rule space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span className="font-semibold text-ink">Last 28 days consistency</span>
              <span className="font-mono tabular-nums">Goal line: {data.reminder.dailyGoalXp} XP</span>
            </div>
            <div className="grid grid-cols-14 sm:grid-cols-28 gap-1.5" aria-label="28-day study consistency">
              {stats.last28Days.map((d) => (
                <div
                  key={d.date}
                  title={`${d.date}: ${d.xp} XP · ${d.minutes} min`}
                  className={`h-3.5 rounded-[4px] transition-colors ${
                    d.level === 0
                      ? 'bg-paper-3'
                      : d.level === 1
                        ? 'bg-ink/30'
                        : d.level === 2
                          ? 'bg-ink/75'
                          : 'bg-accent'
                  } ${d.isToday ? 'ring-1 ring-offset-1 ring-ink ring-offset-paper-2' : ''}`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] text-muted">
              <span>4 weeks ago</span>
              <span>Teal = Goal reached · Ink = Active · Today highlighted</span>
            </div>
          </div>
        </div>

        {/* CEFR Mastery Breakdown — Hallmark Ink Ruled Index */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-lg font-bold text-ink">Proficiency by CEFR level</h2>
            <p className="text-xs text-muted mt-1">
              Track mastery across vocabulary, grammar units, and practice drills.
            </p>
          </div>

          <div className="border-t border-ink divide-y divide-rule flex-1">
            {levelBreakdown.map((tier) => (
              <div key={tier.key} className="py-5 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-base font-semibold text-ink">{tier.label}</span>
                    <span className="font-mono text-xs text-muted">{tier.cefr}</span>
                  </div>
                  <span className="font-mono text-sm font-medium text-ink tabular-nums">
                    {tier.overallPct}%
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
                  <div
                    style={{ width: `${tier.overallPct}%` }}
                    className="h-full rounded-full bg-accent transition-all duration-300"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted tabular-nums">
                  <span>
                    {tier.wordsMastered}/{tier.totalWords} vocab · {tier.grammarDone}/{tier.totalGrammar} grammar · {tier.exDone}/{tier.totalExercises} drills
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('exercises', tier.key)}
                    className="font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4 whitespace-nowrap"
                  >
                    Practice {tier.label}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Milestones Ledger */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-ink">Study milestones</h2>
            <p className="text-xs text-muted mt-0.5">
              Quiet benchmarks earned across placement, vocabulary, grammar, shadowing, reading, and consistency.
            </p>
          </div>
          <span className="font-mono text-xs text-muted tabular-nums">
            {stats.milestones.filter((m) => m.achieved).length} / {stats.milestones.length} achieved
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {stats.milestones.map((ms) => (
            <div
              key={ms.id}
              className={`rounded-xl border p-4 flex items-start justify-between gap-3 transition-colors ${
                ms.achieved
                  ? 'border-accent bg-accent-soft/55'
                  : 'border-rule bg-paper-2'
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-sm font-bold ${
                    ms.achieved ? 'text-accent-soft-ink' : 'text-ink'
                  }`}
                >
                  {ms.title}
                </p>
                <p className="text-xs text-muted mt-1">{ms.detail}</p>
              </div>
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  ms.achieved ? 'text-accent' : 'text-rule'
                }`}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
