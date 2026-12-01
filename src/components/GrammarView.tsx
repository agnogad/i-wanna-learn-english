import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  PenLine,
  RotateCcw,
  Search,
  Timer,
  Volume2,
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
import { ReferenceDeskPanel } from './ReferenceDeskPanel';
import { speakText } from '../utils/speech';

interface GrammarViewProps {
  store: AppStore;
  initialLevel?: Level | 'all';
  initialLessonId?: string;
  initialSection?: 'curriculum' | 'reference';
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
}) => {
  const {
    data,
    recordGrammarAnswer,
    recordGrammarResult,
    toggleGrammarComplete,
    saveGrammarNote,
    logActivity,
  } = store;

  const [sectionTab, setSectionTab] = useState<'curriculum' | 'reference'>(initialSection);
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>(initialLevel);
  const [onlyWithNotes, setOnlyWithNotes] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLesson, setSelectedLesson] = useState<GrammarLesson | null>(() =>
    initialLessonId ? ALL_GRAMMAR_LESSONS.find((l) => l.id === initialLessonId) ?? null : null
  );
  const [lessonTab, setLessonTab] = useState<'guide' | 'test'>('guide');

  // Lesson test state
  const [testIndex, setTestIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [testFinished, setTestFinished] = useState<boolean>(false);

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
    const q = searchQuery.trim().toLowerCase();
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
  }, [levelFilter, onlyWithNotes, searchQuery, data.grammarNotes]);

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

  // Countdown tick for timed mixed exams
  useEffect(() => {
    if (!mixedExam || mixedDone || mixedExamMode !== 'mixed' || !mixedTimed) return;
    if (mixedSecondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setMixedSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mixedExam, mixedDone, mixedExamMode, mixedTimed, mixedSecondsLeft]);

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

  // Keyboard shortcuts (1-4 to pick option, Enter to advance) during tests
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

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
          <span>Back to Grammar Curriculum</span>
        </button>

        {mixedDone ? (
          <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-8 text-center space-y-5">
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
                    className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                  >
                    Review Remaining ({data.missedGrammarIds.length})
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => startMixedExam()}
                  className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                >
                  New {mixedExamSize}-Question Exam
                </button>
              )}
              <button
                type="button"
                onClick={() => setMixedExam(null)}
                className="rounded-[10px] border border-rule bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 min-h-[44px]"
              >
                Return to Lessons
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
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
                className="h-full bg-accent transition-all duration-200"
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
                    className={`w-full flex items-center justify-between gap-3 rounded-[10px] border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] ${style}`}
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
              <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
                <p className={`text-xs font-semibold ${isRight ? 'text-ok' : 'text-err'}`}>
                  {isRight ? 'Correct' : 'Explanation'}
                </p>
                <p className="text-sm text-ink-2 leading-relaxed">{current.explanation}</p>
                <button
                  type="button"
                  onClick={handleMixedNext}
                  className="w-full rounded-[10px] border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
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
            <span>All {ALL_GRAMMAR_LESSONS.length} Grammar Units</span>
          </button>

          <div className="inline-flex items-center p-1 rounded-[10px] border border-rule bg-paper-2">
            <button
              type="button"
              onClick={() => setLessonTab('guide')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-[7px] transition-colors min-h-[34px] ${
                lessonTab === 'guide' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              Lesson Guide
            </button>
            <button
              type="button"
              onClick={() => {
                setLessonTab('test');
                resetLessonTest();
              }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-[7px] transition-colors min-h-[34px] ${
                lessonTab === 'test' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              Lesson Test ({selectedLesson.questions.length} Qs)
            </button>
          </div>
        </div>

        {/* Lesson Heading */}
        <header className="space-y-3 pb-6 editorial-double-rule">
          <p className="text-xs text-muted capitalize font-mono tabular-nums">
            Unit {String(selectedLesson.order).padStart(2, '0')} · {selectedLesson.level} ({selectedLesson.cefr}) · {selectedLesson.category}
            {progress?.attempts ? ` · Best Score ${progress.bestScore}%` : ''}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              {selectedLesson.title}
            </h1>
            <button
              type="button"
              onClick={() => toggleGrammarComplete(selectedLesson.id)}
              className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 min-h-[38px] transition-colors ${
                progress?.completed
                  ? 'border-accent/35 bg-accent-soft text-accent-soft-ink'
                  : 'border-rule bg-paper-2 text-ink hover:border-ink/40'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{progress?.completed ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
          <p className="text-base text-ink-2 leading-relaxed max-w-[68ch]">
            {selectedLesson.summary}
          </p>
        </header>

        {lessonTab === 'guide' ? (
          <div className="space-y-10">
            {/* Core Structure Formula */}
            <section className="rounded-xl border border-rule bg-paper-2 p-5 sm:p-6 space-y-2">
              <p className="text-xs font-semibold text-muted">Core Pattern & Structure</p>
              <p className="font-mono text-sm sm:text-base text-accent font-medium leading-relaxed">
                {selectedLesson.formula}
              </p>
            </section>

            {/* Key Rules — Hallmark Ink Ruled Reference Section */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-ink">Key Rules & Natural Examples</h2>
              <div className="border-t border-ink divide-y divide-rule">
                {selectedLesson.rules.map((rule, idx) => (
                  <div key={rule.title} className="py-6 space-y-3.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg font-bold text-ink">{rule.title}</h3>
                    </div>
                    <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed max-w-[68ch]">
                      {rule.explanation}
                    </p>
                    <ul className="pt-2 space-y-2 border-t border-rule-2">
                      {rule.examples.map((ex) => (
                        <li
                          key={ex}
                          className="flex items-start justify-between gap-3 text-sm sm:text-[15px] text-ink"
                        >
                          <span className="leading-relaxed">{ex}</span>
                          <button
                            type="button"
                            onClick={() => speakText(ex, { rate: 0.92 })}
                            aria-label="Hear example sentence"
                            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 shrink-0 transition-colors"
                          >
                            <Volume2 className="w-4 h-4" />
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
              <h2 className="text-xl font-bold text-ink">Common Mistakes to Avoid</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedLesson.mistakes.map((m) => (
                  <div
                    key={m.wrong}
                    className="rounded-xl border border-rule bg-paper-2 p-5 space-y-2.5"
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
                  <span>Personal Study Notes</span>
                </label>
                <div className="flex items-center gap-3 text-xs text-muted">
                  {(data.grammarNotes[selectedLesson.id] ?? '').trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => saveGrammarNote(selectedLesson.id, '')}
                      className="font-semibold text-muted hover:text-ink underline decoration-rule underline-offset-4"
                    >
                      Clear note
                    </button>
                  )}
                  <span>Saved locally on this device</span>
                </div>
              </div>
              <textarea
                id="grammar-lesson-notes"
                rows={3}
                value={data.grammarNotes[selectedLesson.id] ?? ''}
                onChange={(e) => saveGrammarNote(selectedLesson.id, e.target.value)}
                placeholder={`Write your own example sentences, memory hooks, or tricky exceptions for ${selectedLesson.title}...`}
                className="w-full rounded-[10px] border border-rule bg-paper p-3.5 text-sm text-ink placeholder:text-muted leading-relaxed"
              />
            </section>

            {/* Bottom CTA into Lesson Test */}
            <div className="rounded-xl border border-rule bg-paper-2 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-ink">
                  Ready to verify this grammar unit?
                </h3>
                <p className="text-xs text-muted mt-1">
                  Score 65% or higher on the {selectedLesson.questions.length}-question test to mark this unit mastered.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLessonTab('test');
                  resetLessonTest();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 transition-opacity whitespace-nowrap min-h-[44px]"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Start Lesson Test</span>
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
              <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-8 text-center space-y-5">
                <p className="text-xs font-semibold text-muted">
                  {selectedLesson.title} · Test Result
                </p>
                <h2 className="font-display text-5xl font-bold text-ink tabular-nums">
                  {Math.round((correctCount / selectedLesson.questions.length) * 100)}%
                </h2>
                <p className="text-sm text-ink-2 tabular-nums">
                  {correctCount} of {selectedLesson.questions.length} correct.
                  {Math.round((correctCount / selectedLesson.questions.length) * 100) >= 65
                    ? ' Unit marked as completed!'
                    : ' Review the guide and try again to reach 65%.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetLessonTest}
                    className="rounded-[10px] border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                  >
                    Retake Test
                  </button>
                  <button
                    type="button"
                    onClick={() => setLessonTab('guide')}
                    className="rounded-[10px] border border-rule bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 min-h-[44px]"
                  >
                    Review Lesson Guide
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between text-xs text-muted tabular-nums">
                  <span>
                    Question {testIndex + 1} of {selectedLesson.questions.length}
                  </span>
                  <span className="font-mono">Correct: {correctCount}</span>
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
                    let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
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
                        className={`w-full flex items-center justify-between gap-3 rounded-[10px] border px-4 py-3.5 text-left text-sm transition-colors min-h-[48px] ${style}`}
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

                {answered && (
                  <div className="rounded-[10px] border border-rule bg-paper p-4 space-y-3">
                    <p
                      className={`text-xs font-semibold ${
                        selectedChoice === currentQ.answerIndex ? 'text-ok' : 'text-err'
                      }`}
                    >
                      {selectedChoice === currentQ.answerIndex ? 'Correct' : 'Not quite — here is why'}
                    </p>
                    <p className="text-sm text-ink-2 leading-relaxed">{currentQ.explanation}</p>
                    <button
                      type="button"
                      onClick={handleLessonNext}
                      className="w-full rounded-[10px] border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                    >
                      {testIndex + 1 >= selectedLesson.questions.length ? 'Finish Test' : 'Next Question'}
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
    MINIMAL_PAIRS.length +
    PRONUNCIATION_TRAPS.length;

  // CURRICULUM DIRECTORY + REFERENCE DESK VIEW
  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 editorial-double-rule">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-muted tabular-nums">
            {ALL_GRAMMAR_LESSONS.length} comprehensive units · {TOTAL_GRAMMAR_QUESTIONS} graded questions · {totalReferenceItems} reference entries
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            Grammar Curriculum & Reference
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 rounded-[10px] border border-rule bg-paper-2">
            <button
              type="button"
              onClick={() => setSectionTab('curriculum')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-[7px] transition-colors min-h-[34px] ${
                sectionTab === 'curriculum' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              Curriculum ({ALL_GRAMMAR_LESSONS.length})
            </button>
            <button
              type="button"
              onClick={() => setSectionTab('reference')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-[7px] transition-colors min-h-[34px] ${
                sectionTab === 'reference' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              Reference Desk ({totalReferenceItems})
            </button>
          </div>
        </div>
      </div>

      {sectionTab === 'reference' ? (
        <ReferenceDeskPanel store={store} />
      ) : (
        <>
          {/* Exam & Mistake Review Action Strip */}
          <div className="rounded-xl border border-rule bg-paper-2 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-ink">Comprehensive Grammar Assessment</p>
              <p className="text-xs text-muted">
                Draw a fresh randomized exam from the selected level, or clear your missed questions. Keyboard shortcuts: 1–4 and Enter.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {data.missedGrammarIds.length > 0 && (
                <button
                  type="button"
                  onClick={startMistakeReview}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-accent bg-accent-soft px-3.5 py-2 text-xs font-semibold text-accent-soft-ink hover:opacity-90 transition-opacity whitespace-nowrap min-h-[42px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Review Mistakes ({data.missedGrammarIds.length})</span>
                </button>
              )}

              <div
                role="group"
                aria-label="Mixed exam length"
                className="inline-flex items-center p-1 rounded-[10px] border border-rule bg-paper"
              >
                {([15, 25, 40] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setMixedExamSize(size)}
                    className={`px-2.5 py-1.5 text-xs font-mono font-medium tabular-nums rounded-[7px] transition-colors min-h-[32px] ${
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
                className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap min-h-[42px] ${
                  mixedTimed
                    ? 'border-accent bg-accent-soft text-accent-soft-ink'
                    : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>
                  {mixedTimed
                    ? `Timed · ${Math.round(getTimedExamSeconds(mixedExamSize) / 60)}m`
                    : 'Untimed'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => startMixedExam()}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2 text-xs sm:text-sm font-semibold text-paper hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Take {mixedExamSize}-Question Exam</span>
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-rule">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(
                [
                  { id: 'all', label: `All Units (${GRAMMAR_COUNTS.all})` },
                  { id: 'beginner', label: `Beginner A1–A2 (${GRAMMAR_COUNTS.beginner})` },
                  { id: 'intermediate', label: `Intermediate B1–B2 (${GRAMMAR_COUNTS.intermediate})` },
                  { id: 'advanced', label: `Advanced C1–C2 (${GRAMMAR_COUNTS.advanced})` },
                ] as const
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevelFilter(lvl.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-[10px] border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    levelFilter === lvl.id
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-paper-2 border-rule text-ink-2 hover:border-ink/40'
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
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-[10px] border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    onlyWithNotes
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                  }`}
                >
                  <PenLine className="w-3.5 h-3.5" />
                  <span>Notes ({notedCount})</span>
                </button>
              )}

              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tenses, modals, clauses..."
                  className="w-full rounded-[10px] border border-rule bg-paper-2 pl-9 pr-3 py-2 text-sm sm:text-xs text-ink placeholder:text-muted min-h-[40px]"
                />
              </div>
            </div>
          </div>

      {/* Ruled Curriculum Syllabus */}
      {filteredLessons.length === 0 ? (
        <div className="rounded-xl border border-rule bg-paper-2 p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-ink">No grammar units match your search.</p>
          <button
            type="button"
            onClick={() => {
              setLevelFilter('all');
              setOnlyWithNotes(false);
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
          >
            Reset search
          </button>
        </div>
      ) : (
        <div className="border-t border-ink divide-y divide-rule">
          {filteredLessons.map((lesson) => {
            const prog = data.grammarProgress[lesson.id];
            const hasNote = Boolean(data.grammarNotes[lesson.id]?.trim());
            return (
              <article
                key={lesson.id}
                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-paper-2/50 transition-colors px-2 -mx-2 rounded-lg"
              >
                {/* Unit Number + Title */}
                <div className="lg:col-span-4 flex items-baseline gap-3.5 min-w-0">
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

                {/* Summary & Pattern */}
                <div className="lg:col-span-5 space-y-1 min-w-0">
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    {lesson.summary}
                  </p>
                  <p className="font-mono text-[11px] text-muted truncate">
                    {lesson.formula}
                  </p>
                </div>

                {/* Status + Actions */}
                <div className="lg:col-span-3 flex items-center lg:justify-end gap-3 flex-wrap">
                  {prog?.completed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Done{prog.bestScore ? ` · ${prog.bestScore}%` : ''}</span>
                    </span>
                  ) : prog?.attempts ? (
                    <span className="font-mono text-xs text-muted tabular-nums">
                      Best {prog.bestScore}%
                    </span>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => openLesson(lesson, false)}
                    className="text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4 min-h-[36px] px-1"
                  >
                    Read Guide
                  </button>

                  <button
                    type="button"
                    onClick={() => openLesson(lesson, true)}
                    className="rounded-[10px] border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink/40 transition-colors min-h-[36px]"
                  >
                    Take Test
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
        </>
      )}
    </div>
  );
};
