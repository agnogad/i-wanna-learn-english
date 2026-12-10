import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  List,
  Map,
  PenLine,
  Play,
  RotateCcw,
  Search,
  Timer,
  Trophy,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { GrammarLesson, GrammarQuestion, Level } from '../types';
import {
  ALL_GRAMMAR_LESSONS,
  GRAMMAR_COUNTS,
  TOTAL_GRAMMAR_QUESTIONS,
  getGrammarQuestionsByIds,
  getMixedGrammarExam,
} from '../data/grammar';
import { IRREGULAR_VERBS, PHRASAL_VERBS, IDIOMS_AND_COLLOCATIONS } from '../data/referenceDesk';
import { MINIMAL_PAIRS, PRONUNCIATION_TRAPS } from '../data/pronunciationLab';
import { WORD_FAMILIES } from '../data/wordFamilies';
import { CONFUSABLE_PAIRS } from '../data/confusables';
import { ReferenceDeskPanel, type RefTab } from './ReferenceDeskPanel';
import { speakText } from '../utils/speech';
import { useI18n } from '../i18n';
import { AnimatePresence, motion } from 'motion/react';
import { AudioWaveBars, CelebrationBurst, NATIVE_SHEET_EASE, TAB_SPRING } from './MotionPrimitives';

const PATH_S_OFFSETS = [0, -44, -68, -36, 20, 64, 48, -10] as const;

type PathEntry =
  | {
      kind: 'section';
      id: string;
      level: Level;
      cefrRange: string;
      doneCount: number;
      totalCount: number;
    }
  | {
      kind: 'lesson';
      id: string;
      lesson: GrammarLesson;
      x: number;
      prevX: number | null;
      prevDone: boolean;
    }
  | {
      kind: 'checkpoint';
      id: string;
      x: number;
      prevX: number | null;
      prevDone: boolean;
      index: number;
    };

interface GrammarViewProps {
  store: AppStore;
  initialLevel?: Level | 'all';
  initialLessonId?: string;
  initialSection?: 'curriculum' | 'reference';
  initialReferenceTab?: RefTab;
  isActive?: boolean;
  modalOpen?: boolean;
}

function getTimedExamSeconds(size: 15 | 25 | 40): number {
  if (size === 15) return 8 * 60;
  if (size === 25) return 12 * 60;
  return 18 * 60;
}

export const GrammarView: React.FC<GrammarViewProps> = ({
  store,
  initialLevel = 'all',
  initialLessonId,
  initialSection = 'curriculum',
  initialReferenceTab,
  isActive = true,
  modalOpen = false,
}) => {
  const {
    data,
    recordGrammarAnswer,
    recordGrammarResult,
    toggleGrammarComplete,
    saveGrammarNote,
    logActivity,
  } = store;
  const { t, lang, levelLabel } = useI18n();

  const [sectionTab, setSectionTab] = useState<'curriculum' | 'reference'>(initialSection);
  const [curriculumLayout, setCurriculumLayout] = useState<'path' | 'list'>('path');
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>(initialLevel);
  const [onlyWithNotes, setOnlyWithNotes] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson | null>(() =>
    initialLessonId ? ALL_GRAMMAR_LESSONS.find((l) => l.id === initialLessonId) ?? null : null
  );
  const [lessonTab, setLessonTab] = useState<'guide' | 'test'>('guide');

  // Lesson test & audio state
  const [testIndex, setTestIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [testFinished, setTestFinished] = useState<boolean>(false);
  const [speakingExample, setSpeakingExample] = useState<string | null>(null);

  // Comprehensive Mixed Level Exam / Mistake Review state
  const [mixedExamSize, setMixedExamSize] = useState<15 | 25 | 40>(25);
  const [mixedTimed, setMixedTimed] = useState<boolean>(false);
  const [mixedSecondsLeft, setMixedSecondsLeft] = useState<number>(getTimedExamSeconds(25));
  const [mixedTimedOut, setMixedTimedOut] = useState<boolean>(false);
  const [mixedExamMode, setMixedExamMode] = useState<'mixed' | 'mistakes'>('mixed');
  const [mixedExam, setMixedExam] = useState<
    (GrammarQuestion & { lessonTitle: string; cefr: string })[] | null
  >(null);
  const [mixedIdx, setMixedIdx] = useState<number>(0);
  const [mixedChoice, setMixedChoice] = useState<number | null>(null);
  const [mixedScore, setMixedScore] = useState<number>(0);
  const [mixedDone, setMixedDone] = useState<boolean>(false);

  useEffect(() => {
    if (initialLessonId) {
      const target = ALL_GRAMMAR_LESSONS.find((l) => l.id === initialLessonId);
      if (target) {
        setSelectedLesson(target);
        setSectionTab('curriculum');
        setLessonTab('guide');
        setMixedExam(null);
      }
    }
  }, [initialLessonId]);

  useEffect(() => {
    setLevelFilter(initialLevel);
  }, [initialLevel]);

  useEffect(() => {
    if (initialSection === 'reference') {
      setSectionTab('reference');
      setSelectedLesson(null);
      setMixedExam(null);
    }
  }, [initialSection]);

  const notedCount = useMemo(
    () => Object.keys(data.grammarNotes).filter((id) => data.grammarNotes[id]?.trim()).length,
    [data.grammarNotes]
  );

  const filteredLessons = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    return ALL_GRAMMAR_LESSONS.filter((lesson) => {
      if (levelFilter !== 'all' && lesson.level !== levelFilter) return false;
      if (onlyWithNotes && !(data.grammarNotes[lesson.id]?.trim())) return false;
      if (q) {
        return (
          lesson.title.toLowerCase().includes(q) ||
          lesson.category.toLowerCase().includes(q) ||
          lesson.summary.toLowerCase().includes(q) ||
          lesson.cefr.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [levelFilter, onlyWithNotes, deferredSearchQuery, data.grammarNotes]);

  useEffect(() => {
    setFocusedNodeId(null);
  }, [levelFilter, curriculumLayout, deferredSearchQuery, onlyWithNotes]);

  const pathEntries = useMemo<PathEntry[]>(() => {
    const entries: PathEntry[] = [];
    let lastLevel: Level | null = null;
    let stepInSection = 0;
    let prevX: number | null = null;
    let prevDone = false;
    let checkpointNum = 0;

    const tierStats = (lvl: Level) => {
      const inTier = filteredLessons.filter((item) => item.level === lvl);
      const done = inTier.filter((item) => Boolean(data.grammarProgress[item.id]?.completed)).length;
      const cefrRange = lvl === 'beginner' ? 'A1–A2' : lvl === 'intermediate' ? 'B1–B2' : 'C1–C2';
      return { doneCount: done, totalCount: inTier.length, cefrRange };
    };

    filteredLessons.forEach((lesson, idx) => {
      if (levelFilter === 'all' && lesson.level !== lastLevel) {
        lastLevel = lesson.level;
        stepInSection = 0;
        prevX = null;
        prevDone = false;
        const stats = tierStats(lesson.level);
        entries.push({
          kind: 'section',
          id: `section-${lesson.level}`,
          level: lesson.level,
          cefrRange: stats.cefrRange,
          doneCount: stats.doneCount,
          totalCount: stats.totalCount,
        });
      }

      const x = PATH_S_OFFSETS[stepInSection % PATH_S_OFFSETS.length];
      const isDone = Boolean(data.grammarProgress[lesson.id]?.completed);
      entries.push({
        kind: 'lesson',
        id: lesson.id,
        lesson,
        x,
        prevX,
        prevDone,
      });

      prevX = x;
      prevDone = isDone;
      stepInSection += 1;

      const showCheckpoint = (idx + 1) % 4 === 0 && idx < filteredLessons.length - 1;
      if (showCheckpoint) {
        checkpointNum += 1;
        const cpX = PATH_S_OFFSETS[stepInSection % PATH_S_OFFSETS.length];
        entries.push({
          kind: 'checkpoint',
          id: `checkpoint-${lesson.id}`,
          x: cpX,
          prevX,
          prevDone: isDone,
          index: checkpointNum,
        });
        prevX = cpX;
        prevDone = isDone;
        stepInSection += 1;
      }
    });

    return entries;
  }, [filteredLessons, levelFilter, data.grammarProgress]);

  const openLesson = (lesson: GrammarLesson, startOnTest = false) => {
    setSelectedLesson(lesson);
    setLessonTab(startOnTest ? 'test' : 'guide');
    setTestIndex(0);
    setSelectedChoice(null);
    setCorrectCount(0);
    setTestFinished(false);
  };

  const resetLessonTest = () => {
    setTestIndex(0);
    setSelectedChoice(null);
    setCorrectCount(0);
    setTestFinished(false);
  };

  const handleLessonAnswer = (optIdx: number) => {
    if (!selectedLesson || selectedChoice !== null) return;
    setSelectedChoice(optIdx);
    const q = selectedLesson.questions[testIndex];
    const isRight = optIdx === q.answerIndex;
    recordGrammarAnswer(q.id, isRight);
    if (isRight) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleLessonNext = () => {
    if (!selectedLesson) return;
    if (testIndex + 1 >= selectedLesson.questions.length) {
      const pct = Math.round((correctCount / selectedLesson.questions.length) * 100);
      recordGrammarResult(selectedLesson.id, pct, selectedLesson.questions.length);
      setTestFinished(true);
      return;
    }
    setTestIndex((i) => i + 1);
    setSelectedChoice(null);
  };

  const startMixedExam = (sizeOverride?: 15 | 25 | 40) => {
    const count = sizeOverride ?? mixedExamSize;
    const questions = getMixedGrammarExam(levelFilter, count);
    setMixedExamMode('mixed');
    setMixedExam(questions);
    setMixedIdx(0);
    setMixedChoice(null);
    setMixedScore(0);
    setMixedDone(false);
    setMixedTimedOut(false);
    setMixedSecondsLeft(getTimedExamSeconds(count));
    setSelectedLesson(null);
  };

  const startMistakeReview = () => {
    const questions = getGrammarQuestionsByIds(data.missedGrammarIds);
    if (questions.length === 0) return;
    setMixedExamMode('mistakes');
    setMixedExam(questions);
    setMixedIdx(0);
    setMixedChoice(null);
    setMixedScore(0);
    setMixedDone(false);
    setMixedTimedOut(false);
    setSelectedLesson(null);
  };

  // Countdown tick for timed mixed exams (stable single interval; pauses when tab is hidden)
  const hasMixedTimeLeft = mixedSecondsLeft > 0;
  useEffect(() => {
    if (!isActive || !mixedExam || mixedDone || mixedExamMode !== 'mixed' || !mixedTimed || !hasMixedTimeLeft) return;
    const id = window.setInterval(() => {
      setMixedSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isActive, mixedExam, mixedDone, mixedExamMode, mixedTimed, hasMixedTimeLeft]);

  // Auto-submit when countdown reaches zero
  useEffect(() => {
    if (mixedExam && !mixedDone && mixedExamMode === 'mixed' && mixedTimed && mixedSecondsLeft === 0) {
      logActivity({
        xp: Math.max(10, mixedScore * 5),
        minutes: Math.max(2, Math.round(getTimedExamSeconds(mixedExamSize) / 60)),
        questionsAnswered: Math.max(1, mixedIdx + (mixedChoice !== null ? 1 : 0)),
      });
      setMixedTimedOut(true);
      setMixedDone(true);
    }
  }, [
    mixedExam,
    mixedDone,
    mixedExamMode,
    mixedTimed,
    mixedSecondsLeft,
    mixedScore,
    mixedExamSize,
    mixedIdx,
    mixedChoice,
    logActivity,
  ]);

  const handleMixedAnswer = (optIdx: number) => {
    if (!mixedExam || mixedChoice !== null) return;
    setMixedChoice(optIdx);
    const currentQ = mixedExam[mixedIdx];
    const isRight = optIdx === currentQ.answerIndex;
    recordGrammarAnswer(currentQ.id, isRight);
    if (isRight) {
      setMixedScore((s) => s + 1);
    }
  };

  const handleMixedNext = () => {
    if (!mixedExam) return;
    if (mixedIdx + 1 >= mixedExam.length) {
      logActivity({
        xp: Math.max(15, mixedScore * 5),
        minutes: Math.max(2, Math.round(mixedExam.length * 0.35)),
        questionsAnswered: mixedExam.length,
      });
      setMixedDone(true);
      return;
    }
    setMixedIdx((i) => i + 1);
    setMixedChoice(null);
  };

  // Keyboard shortcuts (1-4 to pick option, Enter to advance) during active visible tests
  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

    if (mixedExam && !mixedDone) {
      const current = mixedExam[mixedIdx];
      if (!current) return;
      if (mixedChoice === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < current.options.length) {
          e.preventDefault();
          handleMixedAnswer(idx);
        }
      } else if (mixedChoice !== null && e.key === 'Enter') {
        e.preventDefault();
        handleMixedNext();
      }
      return;
    }

    if (selectedLesson && lessonTab === 'test' && !testFinished) {
      const currentQ = selectedLesson.questions[testIndex];
      if (!currentQ) return;
      if (selectedChoice === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQ.options.length) {
          e.preventDefault();
          handleLessonAnswer(idx);
        }
      } else if (selectedChoice !== null && e.key === 'Enter') {
        e.preventDefault();
        handleLessonNext();
      }
    }
  };

  const grammarShortcutsActive =
    isActive &&
    !modalOpen &&
    Boolean((mixedExam && !mixedDone) || (selectedLesson && lessonTab === 'test' && !testFinished));

  useEffect(() => {
    if (!grammarShortcutsActive) return;
    const listener = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [grammarShortcutsActive]);

  // MIXED LEVEL EXAM VIEW
  if (mixedExam) {
    const current = mixedExam[mixedIdx];
    const answered = mixedChoice !== null;
    const isRight = mixedChoice === current?.answerIndex;

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => setMixedExam(null)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('grammar.backToPath')}</span>
        </button>

        {mixedDone ? (
          <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-8 text-center space-y-5">
            <p className="text-xs font-semibold text-muted capitalize">
              {mixedExamMode === 'mistakes'
                ? 'Mistake Review Session Complete'
                : mixedTimedOut
                  ? `Time Expired · Timed ${levelFilter} Grammar Assessment`
                  : `Comprehensive ${levelFilter} Grammar Assessment`}
            </p>
            <h2 className="font-display text-5xl font-bold text-ink tabular-nums">
              {Math.round((mixedScore / mixedExam.length) * 100)}%
            </h2>
            <p className="text-sm text-ink-2 tabular-nums">
              {mixedExamMode === 'mistakes'
                ? `You cleared ${mixedScore} of ${mixedExam.length} previously missed grammar questions.`
                : `You scored ${mixedScore} out of ${mixedExam.length} across mixed grammar units.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {mixedExamMode === 'mistakes' ? (
                data.missedGrammarIds.length > 0 && (
                  <button
                    type="button"
                    onClick={startMistakeReview}
                    className="rounded-xl border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                  >
                    Review Remaining ({data.missedGrammarIds.length})
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => startMixedExam()}
                  className="rounded-xl border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                >
                  New {mixedExamSize}-Question Exam
                </button>
              )}
              <button
                type="button"
                onClick={() => setMixedExam(null)}
                className="rounded-xl border border-rule bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 min-h-[44px]"
              >
                Return to Lessons
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted tabular-nums">
              <span>
                Question {mixedIdx + 1} of {mixedExam.length} · {current.cefr} · {current.lessonTitle}
              </span>
              <div className="flex items-center gap-3">
                {mixedExamMode === 'mixed' && mixedTimed && (
                  <span
                    className={`inline-flex items-center gap-1 font-mono font-semibold ${
                      mixedSecondsLeft <= 60 ? 'text-err' : 'text-accent'
                    }`}
                  >
                    <Timer className="w-3.5 h-3.5" />
                    <span>
                      {String(Math.floor(mixedSecondsLeft / 60)).padStart(2, '0')}:
                      {String(mixedSecondsLeft % 60).padStart(2, '0')}
                    </span>
                  </span>
                )}
                <span className="font-mono">Score: {mixedScore}</span>
              </div>
            </div>

            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <div
                style={{ width: `${((mixedIdx + (answered ? 1 : 0)) / mixedExam.length) * 100}%` }}
                className="h-full bg-accent transition-[width] duration-200 ease-out"
              />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-ink leading-snug">
              {current.prompt}
            </h2>

            <div className="space-y-2.5">
              {current.options.map((opt, idx) => {
                let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                if (answered) {
                  if (idx === current.answerIndex) {
                    style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                  } else if (idx === mixedChoice) {
                    style = 'border-err bg-err-soft text-err-ink';
                  } else {
                    style = 'border-rule bg-paper opacity-55 text-muted';
                  }
                }
                return (
                  <button
                    key={`${current.id}-${idx}`}
                    type="button"
                    disabled={answered}
                    onClick={() => handleMixedAnswer(idx)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] ${style}`}
                  >
                    <span className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-muted">{idx + 1}.</span>
                      <span>{opt}</span>
                    </span>
                    {answered && idx === current.answerIndex && (
                      <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                    )}
                    {answered && idx === mixedChoice && idx !== current.answerIndex && (
                      <XCircle className="w-4 h-4 text-err shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="rounded-xl border border-rule bg-paper p-4 space-y-3">
                <p className={`text-xs font-semibold ${isRight ? 'text-ok' : 'text-err'}`}>
                  {isRight ? 'Correct' : 'Explanation'}
                </p>
                <p className="text-sm text-ink-2 leading-relaxed">{current.explanation}</p>
                <button
                  type="button"
                  onClick={handleMixedNext}
                  className="w-full rounded-xl border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                >
                  {mixedIdx + 1 >= mixedExam.length ? 'Finish Assessment' : 'Next Question'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // SINGLE LESSON DETAIL & TEST VIEW
  if (selectedLesson) {
    const progress = data.grammarProgress[selectedLesson.id];
    const currentQ = selectedLesson.questions[testIndex];
    const answered = selectedChoice !== null;

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSelectedLesson(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('grammar.backToPath')}</span>
          </button>

          <div className="inline-flex items-center p-1 rounded-2xl border border-rule bg-paper-2 surface-card">
            <button
              type="button"
              onClick={() => setLessonTab('guide')}
              className={`no-press relative px-4 py-1.5 text-xs font-semibold rounded-xl transition-colors min-h-[34px] ${
                lessonTab === 'guide' ? 'text-accent-ink font-bold' : 'text-muted hover:text-ink'
              }`}
            >
              {lessonTab === 'guide' && (
                <motion.span
                  layoutId="grammar-lesson-tab-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-xl bg-accent shadow-xs"
                />
              )}
              <span className="relative z-10">{t('grammar.lessonGuide')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setLessonTab('test');
                resetLessonTest();
              }}
              className={`no-press relative px-4 py-1.5 text-xs font-semibold rounded-xl transition-colors min-h-[34px] ${
                lessonTab === 'test' ? 'text-accent-ink font-bold' : 'text-muted hover:text-ink'
              }`}
            >
              {lessonTab === 'test' && (
                <motion.span
                  layoutId="grammar-lesson-tab-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-xl bg-accent shadow-xs"
                />
              )}
              <span className="relative z-10">
                {t('grammar.practiceTest')} ({selectedLesson.questions.length} {t('common.qs')})
              </span>
            </button>
          </div>
        </div>

        {/* Lesson Heading */}
        <header className="space-y-3 pb-6 editorial-double-rule">
          <p className="text-xs text-muted font-mono tabular-nums">
            {t('common.unit')} {String(selectedLesson.order).padStart(2, '0')} · {levelLabel(selectedLesson.level)} ({selectedLesson.cefr}) · {selectedLesson.category}
            {progress?.attempts ? ` · ${t('common.best')} ${progress.bestScore}%` : ''}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              {selectedLesson.title}
            </h1>
            <button
              type="button"
              onClick={() => toggleGrammarComplete(selectedLesson.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 min-h-[38px] transition-colors ${
                progress?.completed
                  ? 'border-accent/35 bg-accent-soft text-accent-soft-ink'
                  : 'border-rule bg-paper-2 text-ink hover:border-ink/40'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{progress?.completed ? t('grammar.markedComplete') : t('grammar.markComplete')}</span>
            </button>
          </div>
          <p className="text-base text-ink-2 leading-relaxed max-w-[68ch]">
            {selectedLesson.summary}
          </p>
        </header>

        {lessonTab === 'guide' ? (
          <div className="space-y-8">
            {/* Core Structure Formula — Deep Forest Focal Strip */}
            <section className="forest-card rounded-2xl p-5 sm:p-6 space-y-2">
              <p className="text-xs font-semibold text-[var(--hero-kicker)]">
                {t('grammar.corePattern')}
              </p>
              <p className="font-mono text-sm sm:text-base text-white font-semibold leading-relaxed">
                {selectedLesson.formula}
              </p>
            </section>

            {/* Key Rules — Clean Botanical Reference Cards */}
            <section className="space-y-4">
              <h2 className="font-display text-xl font-bold text-ink">{t('grammar.keyRules')}</h2>
              <div className="space-y-3.5">
                {selectedLesson.rules.map((rule, idx) => (
                  <div
                    key={rule.title}
                    className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-accent-soft text-accent-soft-ink font-mono text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-ink">{rule.title}</h3>
                    </div>
                    <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed max-w-[68ch]">
                      {rule.explanation}
                    </p>
                    <ul className="pt-3 space-y-2.5 border-t border-rule-2">
                      {rule.examples.map((ex) => (
                        <li
                          key={ex}
                          className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-3.5 py-2.5 text-sm sm:text-[15px] text-ink"
                        >
                          <span className="leading-relaxed">{ex}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSpeakingExample(ex);
                              speakText(ex, {
                                rate: 0.92,
                                onEnd: () => setSpeakingExample((cur) => (cur === ex ? null : cur)),
                                onError: () => setSpeakingExample((cur) => (cur === ex ? null : cur)),
                              });
                            }}
                            aria-label="Hear example sentence"
                            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border shrink-0 transition-colors ${
                              speakingExample === ex
                                ? 'border-accent bg-accent-soft text-accent'
                                : 'border-rule bg-paper-2 text-muted hover:text-accent hover:border-accent'
                            }`}
                          >
                            {speakingExample === ex ? (
                              <AudioWaveBars active className="text-accent" />
                            ) : (
                              <Volume2 className="w-4 h-4" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Common Mistakes Ledger */}
            <section className="space-y-4">
              <h2 className="font-display text-xl font-bold text-ink">{t('grammar.commonMistakes')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedLesson.mistakes.map((m) => (
                  <div
                    key={m.wrong}
                    className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 space-y-2.5"
                  >
                    <div className="flex items-start gap-2 text-sm text-err">
                      <XCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="line-through decoration-err/70">{m.wrong}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-ok">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{m.right}</span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed pt-1">{m.note}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Personal Study Notes (Local) */}
            <section className="rounded-xl border border-rule bg-paper-2 p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="grammar-lesson-notes"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-ink"
                >
                  <PenLine className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>{t('grammar.personalNotes')}</span>
                </label>
                <div className="flex items-center gap-3 text-xs text-muted">
                  {(data.grammarNotes[selectedLesson.id] ?? '').trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => saveGrammarNote(selectedLesson.id, '')}
                      className="font-semibold text-muted hover:text-ink underline decoration-rule underline-offset-4"
                    >
                      {t('grammar.clearNote')}
                    </button>
                  )}
                  <span>{t('grammar.savedLocally')}</span>
                </div>
              </div>
              <textarea
                id="grammar-lesson-notes"
                rows={3}
                value={data.grammarNotes[selectedLesson.id] ?? ''}
                onChange={(e) => saveGrammarNote(selectedLesson.id, e.target.value)}
                placeholder={t('grammar.notesPlaceholder')}
                className="w-full rounded-xl border border-rule bg-paper p-3.5 text-sm text-ink placeholder:text-muted leading-relaxed focus:border-accent transition-colors"
              />
            </section>

            {/* Bottom CTA into Lesson Test */}
            <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-ink">
                  {t('grammar.readyToVerify')}
                </h3>
                <p className="text-xs text-muted mt-1">
                  {selectedLesson.questions.length} {t('common.questions')} · ≥65%
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLessonTab('test');
                  resetLessonTest();
                }}
                className="btn-meadow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold whitespace-nowrap min-h-[44px]"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{t('grammar.startUnitTest')}</span>
              </button>
            </div>

            {/* Sequential Unit Navigation */}
            {(() => {
              const currentIdx = ALL_GRAMMAR_LESSONS.findIndex((l) => l.id === selectedLesson.id);
              const prevLesson = currentIdx > 0 ? ALL_GRAMMAR_LESSONS[currentIdx - 1] : null;
              const nextLesson =
                currentIdx >= 0 && currentIdx < ALL_GRAMMAR_LESSONS.length - 1
                  ? ALL_GRAMMAR_LESSONS[currentIdx + 1]
                  : null;
              return (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-rule">
                  {prevLesson ? (
                    <button
                      type="button"
                      onClick={() => {
                        openLesson(prevLesson, false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink hover:text-accent transition-colors min-h-[40px]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>
                        Unit {String(prevLesson.order).padStart(2, '0')}: {prevLesson.title}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        openLesson(nextLesson, false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink hover:text-accent transition-colors min-h-[40px] ml-auto"
                    >
                      <span>
                        Unit {String(nextLesson.order).padStart(2, '0')}: {nextLesson.title}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })()}
          </div>
        ) : (
          /* LESSON TEST RUNNER */
          <div className="max-w-2xl mx-auto">
            {testFinished ? (
              <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-8 text-center space-y-5">
                <CelebrationBurst active={Math.round((correctCount / selectedLesson.questions.length) * 100) >= 65} />
                <p className="relative z-10 text-xs font-semibold text-muted">
                  {selectedLesson.title} · Test Result
                </p>
                <h2 className="relative z-10 font-display text-5xl font-bold text-ink tabular-nums">
                  {Math.round((correctCount / selectedLesson.questions.length) * 100)}%
                </h2>
                <p className="relative z-10 text-sm text-ink-2 tabular-nums">
                  {correctCount} of {selectedLesson.questions.length} correct.
                  {Math.round((correctCount / selectedLesson.questions.length) * 100) >= 65
                    ? ' Unit marked as completed!'
                    : ' Review the guide and try again to reach 65%.'}
                </p>
                <div className="relative z-10 flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetLessonTest}
                    className="btn-meadow rounded-xl px-6 py-2.5 text-sm font-bold min-h-[44px]"
                  >
                    {t('grammar.retakeTest')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLessonTab('guide')}
                    className="rounded-xl border border-rule bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-accent/60 min-h-[44px] transition-colors"
                  >
                    {t('grammar.reviewGuide')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between text-xs text-muted tabular-nums">
                  <span>
                    {t('placement.questionOf', { cur: testIndex + 1, total: selectedLesson.questions.length })}
                  </span>
                  <span className="font-mono">{t('common.correct')}: {correctCount}</span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
                  <div
                    style={{
                      width: `${((testIndex + (answered ? 1 : 0)) / selectedLesson.questions.length) * 100}%`,
                    }}
                    className="h-full bg-accent transition-all duration-200"
                  />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                  {currentQ.prompt}
                </h3>

                <div className="space-y-2.5">
                  {currentQ.options.map((opt, idx) => {
                    let style = 'border-rule bg-paper hover:border-accent/60 text-ink';
                    if (answered) {
                      if (idx === currentQ.answerIndex) {
                        style = 'border-ok bg-ok-soft text-ok-ink font-semibold';
                      } else if (idx === selectedChoice) {
                        style = 'border-err bg-err-soft text-err-ink';
                      } else {
                        style = 'border-rule bg-paper opacity-55 text-muted';
                      }
                    }

                    return (
                      <button
                        key={`${currentQ.id}-${idx}`}
                        type="button"
                        disabled={answered}
                        onClick={() => handleLessonAnswer(idx)}
                        className={`w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition-colors min-h-[50px] ${style}`}
                      >
                        <span className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-muted">{idx + 1}.</span>
                          <span>{opt}</span>
                        </span>
                        {answered && idx === currentQ.answerIndex && (
                          <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                        )}
                        {answered && idx === selectedChoice && idx !== currentQ.answerIndex && (
                          <XCircle className="w-4 h-4 text-err shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {!answered && (
                  <p className="hidden md:block text-center font-mono text-[11px] text-muted pt-1">
                    {t('grammar.shortcutsHint')}
                  </p>
                )}

                {answered && (
                  <div className="rounded-2xl border border-rule bg-paper p-4 space-y-3">
                    <p
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        selectedChoice === currentQ.answerIndex ? 'text-ok' : 'text-err'
                      }`}
                    >
                      {selectedChoice === currentQ.answerIndex ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {selectedChoice === currentQ.answerIndex ? t('common.correct') : t('common.explanation')}
                      </span>
                    </p>
                    <p className="text-sm text-ink-2 leading-relaxed">{currentQ.explanation}</p>
                    <button
                      type="button"
                      onClick={handleLessonNext}
                      className="btn-meadow w-full rounded-xl py-3 text-sm font-semibold min-h-[46px]"
                    >
                      {testIndex + 1 >= selectedLesson.questions.length ? t('grammar.finishTest') : t('grammar.nextQuestion')}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const totalReferenceItems =
    IRREGULAR_VERBS.length +
    PHRASAL_VERBS.length +
    IDIOMS_AND_COLLOCATIONS.length +
    WORD_FAMILIES.length +
    CONFUSABLE_PAIRS.length +
    MINIMAL_PAIRS.length +
    PRONUNCIATION_TRAPS.length;

  const activePathLesson =
    filteredLessons.find((l) => !data.grammarProgress[l.id]?.completed) ??
    filteredLessons[0] ??
    ALL_GRAMMAR_LESSONS[0];

  const completedInFilter = filteredLessons.filter(
    (l) => data.grammarProgress[l.id]?.completed
  ).length;

  const showPathMap =
    curriculumLayout === 'path' && !searchQuery.trim() && !onlyWithNotes;

  const activeLevelHeadline =
    levelFilter === 'beginner'
      ? `A1–A2 ${levelLabel('beginner')}`
      : levelFilter === 'intermediate'
        ? `B1–B2 ${levelLabel('intermediate')}`
        : levelFilter === 'advanced'
          ? `C1–C2 ${levelLabel('advanced')}`
          : `A1–C2 ${t('common.allLevels')}`;

  // CURRICULUM DIRECTORY + WINDING LEARNING PATH + REFERENCE DESK VIEW
  return (
    <div className="space-y-5 md:space-y-7">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 pb-5 border-b border-rule/80">
        <div className="space-y-1">
          <p className="font-mono text-[11px] sm:text-xs text-muted tabular-nums">
            {t('grammar.metaBar', {
              units: ALL_GRAMMAR_LESSONS.length,
              qs: TOTAL_GRAMMAR_QUESTIONS,
              ref: totalReferenceItems,
            })}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            {t('grammar.tabCurriculum')}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 rounded-xl border border-rule/75 bg-paper-3/65">
            <button
              type="button"
              onClick={() => setSectionTab('curriculum')}
              className={`no-press relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors min-h-[32px] ${
                sectionTab === 'curriculum'
                  ? 'text-accent-ink font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {sectionTab === 'curriculum' && (
                <motion.span
                  layoutId="grammar-section-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                />
              )}
              <span className="relative z-10">
                {t('grammar.tabCurriculum')} ({ALL_GRAMMAR_LESSONS.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('reference')}
              className={`no-press relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors min-h-[32px] ${
                sectionTab === 'reference'
                  ? 'text-accent-ink font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {sectionTab === 'reference' && (
                <motion.span
                  layoutId="grammar-section-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                />
              )}
              <span className="relative z-10">
                {t('grammar.tabReference')} ({totalReferenceItems})
              </span>
            </button>
          </div>

          {sectionTab === 'curriculum' && (
            <div
              role="group"
              aria-label="Curriculum layout"
              className="inline-flex items-center p-1 rounded-xl border border-rule/75 bg-paper-3/65"
            >
              <button
                type="button"
                onClick={() => setCurriculumLayout('path')}
                aria-pressed={curriculumLayout === 'path'}
                className={`no-press relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors min-h-[32px] ${
                  curriculumLayout === 'path'
                    ? 'text-ink font-semibold'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {curriculumLayout === 'path' && (
                  <motion.span
                    layoutId="grammar-layout-pill"
                    transition={TAB_SPRING}
                    className="absolute inset-0 rounded-lg bg-paper-2 border border-rule/80 shadow-xs"
                  />
                )}
                <Map className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
                <span className="relative z-10">{t('grammar.layoutPath')}</span>
              </button>
              <button
                type="button"
                onClick={() => setCurriculumLayout('list')}
                aria-pressed={curriculumLayout === 'list'}
                className={`no-press relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors min-h-[32px] ${
                  curriculumLayout === 'list'
                    ? 'text-ink font-semibold'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {curriculumLayout === 'list' && (
                  <motion.span
                    layoutId="grammar-layout-pill"
                    transition={TAB_SPRING}
                    className="absolute inset-0 rounded-lg bg-paper-2 border border-rule/80 shadow-xs"
                  />
                )}
                <List className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
                <span className="relative z-10">{t('grammar.layoutList')}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <motion.div
        key={sectionTab}
        initial={{ opacity: 0.25, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.14, ease: NATIVE_SHEET_EASE }}
        className="space-y-5 md:space-y-7"
      >
      {sectionTab === 'reference' ? (
        <ReferenceDeskPanel store={store} initialTab={initialReferenceTab} />
      ) : (
        <>
          {/* Dark-Forest Active Unit Banner (Screen 3 centerpiece) */}
          <section className="forest-card rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden space-y-3.5">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="path-level-select" className="sr-only">
                    Select CEFR Track
                  </label>
                  <select
                    id="path-level-select"
                    value={levelFilter}
                    onChange={(e) => setLevelFilter(e.target.value as Level | 'all')}
                    className="bg-white/12 hover:bg-white/20 text-white font-display font-bold text-sm sm:text-base rounded-xl px-3 py-1.5 border border-white/15 outline-none cursor-pointer transition-colors"
                  >
                    <option value="all" className="text-slate-900">
                      A1–C2 {t('common.allLevels')} ({GRAMMAR_COUNTS.all})
                    </option>
                    <option value="beginner" className="text-slate-900">
                      A1–A2 {levelLabel('beginner')} ({GRAMMAR_COUNTS.beginner})
                    </option>
                    <option value="intermediate" className="text-slate-900">
                      B1–B2 {levelLabel('intermediate')} ({GRAMMAR_COUNTS.intermediate})
                    </option>
                    <option value="advanced" className="text-slate-900">
                      C1–C2 {levelLabel('advanced')} ({GRAMMAR_COUNTS.advanced})
                    </option>
                  </select>
                  <span className="font-mono text-[11px] text-[var(--hero-kicker)] tabular-nums">
                    {t('grammar.doneCount', { done: completedInFilter, total: filteredLessons.length })}
                  </span>
                </div>

                {activePathLesson && (
                  <p className="text-xs sm:text-sm text-white/90 font-medium truncate">
                    {t('common.unit')} {activePathLesson.order} · {activePathLesson.title}
                  </p>
                )}
              </div>

              {activePathLesson && (
                <div className="border-l border-white/18 pl-3.5 sm:pl-5 shrink-0 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openLesson(activePathLesson, false)}
                    aria-label={`${t('common.unit')} ${activePathLesson.order}: ${activePathLesson.title}`}
                    title={t('grammar.lessonGuide')}
                    className="h-11 px-3.5 rounded-xl bg-white/14 hover:bg-white/22 border border-white/20 text-white inline-flex items-center gap-2 text-xs font-semibold transition-colors"
                  >
                    <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="hidden sm:inline">{t('grammar.lessonGuide')}</span>
                  </button>
                </div>
              )}
            </div>

            {filteredLessons.length > 0 && (
              <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  style={{
                    width: `${Math.round((completedInFilter / filteredLessons.length) * 100)}%`,
                  }}
                  className="h-full rounded-full hero-progress-bar transition-[width] duration-300 ease-out"
                />
              </div>
            )}
          </section>

          {/* Filters & Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              {(
                [
                  { id: 'all', label: `${t('common.all')} (${GRAMMAR_COUNTS.all})` },
                  { id: 'beginner', label: `A1–A2 (${GRAMMAR_COUNTS.beginner})` },
                  { id: 'intermediate', label: `B1–B2 (${GRAMMAR_COUNTS.intermediate})` },
                  { id: 'advanced', label: `C1–C2 (${GRAMMAR_COUNTS.advanced})` },
                ] as const
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevelFilter(lvl.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    levelFilter === lvl.id
                      ? 'bg-accent text-accent-ink border-accent'
                      : 'bg-paper-2 border-rule text-ink-2 hover:border-accent/50'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {notedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnlyWithNotes((v) => !v)}
                  aria-pressed={onlyWithNotes}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    onlyWithNotes
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-accent/50'
                  }`}
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>{t('grammar.onlyNotes')} ({notedCount})</span>
                </button>
              )}

              <div className="relative flex-1 sm:w-60">
                <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('grammar.searchPlaceholder')}
                  className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3.5 py-2 text-sm sm:text-xs text-ink placeholder:text-muted min-h-[38px]"
                />
              </div>
            </div>
          </div>

          {/* Main Path or List Content */}
          {filteredLessons.length === 0 ? (
            <div className="rounded-2xl border border-rule bg-paper-2 p-10 text-center space-y-2 surface-card">
              <p className="text-sm font-semibold text-ink">{t('grammar.noUnitsMatch')}</p>
              <button
                type="button"
                onClick={() => {
                  setLevelFilter('all');
                  setOnlyWithNotes(false);
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-accent underline underline-offset-4"
              >
                {t('common.clearSearch')}
              </button>
            </div>
          ) : showPathMap ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
              {/* Duolingo-Style Winding S-Curve Stepping-Stone Roadmap */}
              <div className="lg:col-span-7 rounded-2xl border border-rule bg-paper-2 surface-card overflow-hidden">
                <div className="px-5 py-4 border-b border-rule/80 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {activeLevelHeadline}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {t('grammar.tapSteppingStone')}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted tabular-nums">
                    {completedInFilter}/{filteredLessons.length}
                  </span>
                </div>

                <div className="px-4 py-7 sm:px-6 sm:py-9 bg-paper/45">
                  <div className="relative flex flex-col items-center">
                    {pathEntries.map((entry) => {
                      if (entry.kind === 'section') {
                        return (
                          <div
                            key={entry.id}
                            className="w-full max-w-[420px] my-5 first:mt-0 rounded-2xl border border-rule/85 bg-paper px-4 py-3 flex items-center justify-between gap-3 shadow-xs"
                          >
                            <div className="min-w-0 flex items-center gap-2.5">
                              <span className="font-mono text-[11px] font-bold px-2 py-1 rounded-lg bg-accent-soft text-accent-soft-ink shrink-0">
                                {entry.cefrRange}
                              </span>
                              <p className="font-display text-sm sm:text-[15px] font-bold text-ink truncate">
                                {levelLabel(entry.level)}
                              </p>
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-muted tabular-nums shrink-0">
                              {entry.doneCount}/{entry.totalCount}
                            </span>
                          </div>
                        );
                      }

                      const connector =
                        entry.prevX !== null ? (
                          <svg
                            viewBox="0 0 240 42"
                            aria-hidden="true"
                            className="w-[240px] h-[42px] overflow-visible pointer-events-none mx-auto -my-1 block shrink-0"
                          >
                            <path
                              d={`M ${120 + entry.prevX} 0 C ${120 + entry.prevX} 21, ${120 + entry.x} 21, ${120 + entry.x} 42`}
                              fill="none"
                              stroke={entry.prevDone ? 'var(--color-accent)' : 'var(--color-rule)'}
                              strokeWidth={entry.prevDone ? 3.5 : 2.5}
                              strokeDasharray={entry.prevDone ? undefined : '6 7'}
                              strokeLinecap="round"
                              opacity={entry.prevDone ? 0.72 : 0.9}
                            />
                          </svg>
                        ) : null;

                      if (entry.kind === 'checkpoint') {
                        return (
                          <React.Fragment key={entry.id}>
                            {connector}
                            <div
                              className="flex flex-col items-center py-1"
                              style={{ transform: `translateX(${entry.x}px)` }}
                            >
                              <button
                                type="button"
                                onClick={() => startMixedExam(15)}
                                aria-label={`${t('grammar.milestoneChest')} — 15Q`}
                                className="w-[62px] h-[62px] rounded-full path-node-chest flex items-center justify-center cursor-pointer"
                              >
                                <Trophy className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
                              </button>
                              <div className="mt-2.5 text-center max-w-[164px]">
                                <p className="text-[11px] font-semibold text-ink leading-snug">
                                  {t('grammar.milestoneChest')}
                                </p>
                                <p className="font-mono text-[10px] font-semibold text-accent tabular-nums mt-0.5">
                                  15Q · #{entry.index}
                                </p>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      }

                      const { lesson } = entry;
                      const prog = data.grammarProgress[lesson.id];
                      const isDone = Boolean(prog?.completed);
                      const isActive = activePathLesson?.id === lesson.id;
                      const isFocused = focusedNodeId === lesson.id;
                      const hasNote = Boolean(data.grammarNotes[lesson.id]?.trim());
                      const startBadgeLabel =
                        lang === 'tr' ? 'BAŞLA' : lang === 'ru' ? 'СТАРТ' : 'START';

                      return (
                        <React.Fragment key={lesson.id}>
                          {connector}
                          <div className="w-full flex flex-col items-center py-1">
                            <div
                              className="relative flex flex-col items-center"
                              style={{ transform: `translateX(${entry.x}px)` }}
                            >
                              {/* Floating Duolingo-style START bubble above the active stone */}
                              {isActive && (
                                <div className="path-bubble-bob mb-3 relative z-10 pointer-events-none select-none">
                                  <div className="rounded-xl border border-accent/45 bg-paper px-3.5 py-1.5 shadow-md">
                                    <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-accent">
                                      {startBadgeLabel}
                                    </span>
                                  </div>
                                  <span
                                    aria-hidden="true"
                                    className="block w-2.5 h-2.5 rotate-45 bg-paper border-r border-b border-accent/45 mx-auto -mt-[5px]"
                                  />
                                </div>
                              )}

                              {/* Tactile Circular Stepping-Stone Button */}
                              <button
                                type="button"
                                onClick={() => {
                                  if (isFocused) {
                                    openLesson(lesson, false);
                                  } else {
                                    setFocusedNodeId(lesson.id);
                                  }
                                }}
                                aria-expanded={isFocused}
                                aria-label={`Unit ${lesson.order}: ${lesson.title} (${lesson.cefr})`}
                                className={`relative rounded-full flex items-center justify-center cursor-pointer ${
                                  isActive
                                    ? 'w-[74px] h-[74px] path-node-active'
                                    : isDone
                                      ? 'w-[66px] h-[66px] path-node-done'
                                      : 'w-[66px] h-[66px] path-node-upcoming'
                                } ${isFocused ? 'ring-2 ring-offset-2 ring-accent ring-offset-paper' : ''}`}
                              >
                                {isActive ? (
                                  <Play
                                    className="w-7 h-7 fill-current translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                ) : isDone ? (
                                  <Check className="w-7 h-7 stroke-[2.8]" aria-hidden="true" />
                                ) : (
                                  <span className="font-display text-lg font-bold tabular-nums tracking-tight">
                                    {String(lesson.order).padStart(2, '0')}
                                  </span>
                                )}
                              </button>

                              {/* Stone Caption underneath */}
                              <button
                                type="button"
                                onClick={() => setFocusedNodeId(isFocused ? null : lesson.id)}
                                className="mt-2.5 max-w-[168px] text-center group cursor-pointer"
                              >
                                <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] tabular-nums text-muted">
                                  <span className={isActive ? 'text-accent font-semibold' : ''}>
                                    {t('common.unit')} {String(lesson.order).padStart(2, '0')} · {lesson.cefr}
                                  </span>
                                  {prog?.bestScore ? (
                                    <span className="text-accent font-semibold">
                                      · {prog.bestScore}%
                                    </span>
                                  ) : null}
                                  {hasNote && (
                                    <PenLine
                                      className="w-2.5 h-2.5 text-accent shrink-0"
                                      aria-label="Has personal notes"
                                    />
                                  )}
                                </div>
                                <p
                                  className={`mt-0.5 text-xs font-semibold leading-snug transition-colors ${
                                    isActive
                                      ? 'text-ink group-hover:text-accent'
                                      : 'text-ink-2 group-hover:text-ink'
                                  }`}
                                >
                                  {lesson.title}
                                </p>
                              </button>
                            </div>

                            {/* Interactive Duolingo-style Node Preview Popover */}
                            <AnimatePresence initial={false}>
                              {isFocused && (
                                <motion.div
                                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: -4, scale: 0.97 }}
                                  transition={{ duration: 0.16, ease: NATIVE_SHEET_EASE }}
                                  className="relative w-full max-w-[348px] mt-3.5 z-20"
                                >
                                  {/* Aligned pointer caret pointing up at the tapped stone */}
                                  <div
                                    aria-hidden="true"
                                    className="flex justify-center"
                                    style={{ transform: `translateX(${entry.x}px)` }}
                                  >
                                    <span className="w-3 h-3 rotate-45 bg-paper border-l border-t border-accent/45 -mb-[6px] z-10" />
                                  </div>

                                  <div className="rounded-2xl border border-accent/45 bg-paper p-4 shadow-lg space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent tabular-nums">
                                          {t('common.unit')} {String(lesson.order).padStart(2, '0')} · {lesson.cefr}
                                          {prog?.bestScore ? ` · ${prog.bestScore}%` : ''}
                                        </p>
                                        <h3 className="font-display text-base font-bold text-ink leading-snug mt-0.5">
                                          {lesson.title}
                                        </h3>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => setFocusedNodeId(null)}
                                        aria-label={t('common.close')}
                                        className="w-7 h-7 rounded-lg border border-rule/80 bg-paper-2 text-muted hover:text-ink flex items-center justify-center shrink-0 transition-colors"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>

                                    <p className="text-xs text-ink-2 leading-relaxed">
                                      {lesson.summary}
                                    </p>

                                    <p className="font-mono text-[11px] text-accent-soft-ink bg-accent-soft rounded-xl px-3 py-2">
                                      {lesson.formula}
                                    </p>

                                    <div className="grid grid-cols-2 gap-2 pt-0.5">
                                      <button
                                        type="button"
                                        onClick={() => openLesson(lesson, false)}
                                        className="btn-meadow rounded-xl px-3 py-2.5 text-xs font-semibold min-h-[40px] flex items-center justify-center gap-1.5"
                                      >
                                        <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                        <span className="truncate">{t('grammar.readGuide')}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => openLesson(lesson, true)}
                                        className="rounded-xl border border-rule bg-paper-2 hover:border-accent/60 px-3 py-2.5 text-xs font-semibold text-ink transition-colors min-h-[40px] flex items-center justify-center gap-1.5"
                                      >
                                        <ClipboardCheck className="w-3.5 h-3.5 shrink-0 text-accent" aria-hidden="true" />
                                        <span className="truncate">
                                          {t('grammar.startNTest', { count: lesson.questions.length })}
                                        </span>
                                      </button>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Companion Sidebar (Desktop sticky, Mobile stacked below roadmap) */}
              <aside className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
                {/* Active Unit Quick Launch Card */}
                {activePathLesson && (
                  <div className="rounded-2xl border border-rule bg-paper-2 p-5 surface-card space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                        {t('grammar.upNext')} · {activePathLesson.cefr}
                      </span>
                      <span className="font-mono text-[11px] text-muted tabular-nums">
                        {activePathLesson.questions.length} {t('common.qs')}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-ink leading-snug">
                        {t('common.unit')} {activePathLesson.order}: {activePathLesson.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-2 mt-1.5 leading-relaxed">
                        {activePathLesson.summary}
                      </p>
                    </div>
                    <p className="font-mono text-xs text-accent-soft-ink bg-accent-soft rounded-xl px-3 py-2">
                      {activePathLesson.formula}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => openLesson(activePathLesson, false)}
                        className="btn-meadow rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold min-h-[44px]"
                      >
                        {t('grammar.readGuide')}
                      </button>
                      <button
                        type="button"
                        onClick={() => openLesson(activePathLesson, true)}
                        className="rounded-xl border border-rule bg-paper px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink hover:border-accent/60 transition-colors min-h-[44px]"
                      >
                        {t('grammar.startNTest', { count: activePathLesson.questions.length })}
                      </button>
                    </div>
                  </div>
                )}

                {/* Comprehensive Mixed Assessment Card */}
                <div className="rounded-2xl border border-rule bg-paper-2 p-5 surface-card space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-lg font-semibold text-ink">
                      {t('grammar.mixedExam')}
                    </h2>
                    <p className="text-xs text-muted leading-relaxed">
                      {activeLevelHeadline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div
                      role="group"
                      aria-label="Mixed exam length"
                      className="inline-flex items-center p-1 rounded-xl border border-rule bg-paper"
                    >
                      {([15, 25, 40] as const).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setMixedExamSize(size)}
                          className={`px-3 py-1.5 text-xs font-mono font-semibold tabular-nums rounded-lg transition-colors min-h-[34px] ${
                            mixedExamSize === size
                              ? 'bg-ink text-paper'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          {size}Q
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setMixedTimed((v) => !v)}
                      aria-pressed={mixedTimed}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
                        mixedTimed
                          ? 'border-accent bg-accent-soft text-accent-soft-ink'
                          : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      <span>
                        {mixedTimed
                          ? t('grammar.timed', { min: Math.round(getTimedExamSeconds(mixedExamSize) / 60) })
                          : t('grammar.untimed')}
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => startMixedExam()}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-ink bg-ink px-4 py-2.5 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 transition-opacity min-h-[44px]"
                    >
                      <ClipboardCheck className="w-4 h-4" />
                      <span>{t('grammar.takeExam', { count: mixedExamSize })}</span>
                    </button>

                    {data.missedGrammarIds.length > 0 && (
                      <button
                        type="button"
                        onClick={startMistakeReview}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent bg-accent-soft px-4 py-2.5 text-xs font-semibold text-accent-soft-ink hover:opacity-90 transition-opacity min-h-[42px]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{t('grammar.reviewMissed', { count: data.missedGrammarIds.length })}</span>
                      </button>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            /* List / Syllabus Search View */
            <div className="space-y-4">
              {/* Compact Exam Strip in List mode */}
              <div className="rounded-2xl border border-rule bg-paper-2 p-4 flex flex-wrap items-center justify-between gap-3 surface-card">
                <p className="text-xs font-semibold text-ink">
                  {t('grammar.showingUnits', { count: filteredLessons.length })}
                  {searchQuery.trim() ? ` · “${searchQuery.trim()}”` : ''}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {data.missedGrammarIds.length > 0 && (
                    <button
                      type="button"
                      onClick={startMistakeReview}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-accent bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent-soft-ink min-h-[38px]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{t('grammar.mistakeReview')} ({data.missedGrammarIds.length})</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => startMixedExam()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-ink text-paper px-3.5 py-1.5 text-xs font-semibold min-h-[38px]"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>{t('grammar.mixedExam')} ({mixedExamSize}Q)</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-rule bg-paper-2 surface-card divide-y divide-rule overflow-hidden">
                {filteredLessons.map((lesson) => {
                  const prog = data.grammarProgress[lesson.id];
                  const hasNote = Boolean(data.grammarNotes[lesson.id]?.trim());
                  return (
                    <article
                      key={lesson.id}
                      className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center hover:bg-paper/60 transition-colors"
                    >
                      <div className="lg:col-span-4 flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs text-muted tabular-nums shrink-0">
                          {String(lesson.order).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openLesson(lesson, false)}
                              className="text-left text-base font-bold text-ink hover:text-accent transition-colors leading-snug"
                            >
                              {lesson.title}
                            </button>
                            {hasNote && (
                              <PenLine
                                className="w-3.5 h-3.5 text-accent shrink-0"
                                aria-label="Has personal study notes"
                              />
                            )}
                          </div>
                          <p className="text-xs text-muted capitalize mt-0.5 tabular-nums">
                            {lesson.level} ({lesson.cefr}) · {lesson.category} · {lesson.questions.length} Qs
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-5 space-y-1 min-w-0">
                        <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                          {lesson.summary}
                        </p>
                        <p className="font-mono text-[11px] text-muted truncate">
                          {lesson.formula}
                        </p>
                      </div>

                      <div className="lg:col-span-3 flex items-center lg:justify-end gap-2.5 flex-wrap">
                        {prog?.completed ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent tabular-nums">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t('common.done')}{prog.bestScore ? ` · ${prog.bestScore}%` : ''}</span>
                          </span>
                        ) : prog?.attempts ? (
                          <span className="font-mono text-xs text-muted tabular-nums">
                            {t('common.best')} {prog.bestScore}%
                          </span>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => openLesson(lesson, false)}
                          className="text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4 min-h-[38px] px-1"
                        >
                          {t('grammar.readGuide')}
                        </button>

                        <button
                          type="button"
                          onClick={() => openLesson(lesson, true)}
                          className="rounded-xl border border-rule bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-accent/60 transition-colors min-h-[38px]"
                        >
                          {t('grammar.takeTest')}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
      </motion.div>
    </div>
  );
};
