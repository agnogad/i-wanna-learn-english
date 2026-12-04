import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Headphones,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { DictationExercise, GrammarQuestion, Level, VocabItem } from '../types';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS, getGrammarQuestionsByIds } from '../data/grammar';
import { DICTATION_EXERCISES } from '../data/exercises';
import { speakText, stopSpeaking } from '../utils/speech';
import {
  AnimatedProgressFill,
  AudioWaveBars,
  CelebrationBurst,
  NATIVE_SPRING,
  SHEET_SPRING,
  useIsMobile,
  useScrollLock,
} from './MotionPrimitives';
import { useI18n } from '../i18n';

interface DailyMixModalProps {
  open: boolean;
  onClose: () => void;
  store: AppStore;
}

type MixStep =
  | {
      kind: 'vocab';
      id: string;
      item: VocabItem;
      options: string[];
      answerIndex: number;
      isDue: boolean;
    }
  | {
      kind: 'grammar';
      id: string;
      question: GrammarQuestion;
      lessonTitle: string;
      cefr: string;
      isMistakeReview: boolean;
    }
  | {
      kind: 'dictation';
      id: string;
      exercise: DictationExercise;
    };

function normalizeSentence(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDailyMix(store: AppStore): MixStep[] {
  const { data, stats } = store;
  const preferredLevel: Level = data.placementResult?.recommendedLevel ?? 'beginner';
  const allVocab = [...data.customVocab, ...ALL_VOCABULARY];
  const steps: MixStep[] = [];

  // 1. Pick 3 vocabulary items: due SRS first -> learning -> preferred level new -> fallback
  const chosenVocab: { item: VocabItem; isDue: boolean }[] = [];
  const usedVocabIds = new Set<string>();

  for (const dueId of stats.dueVocabIds) {
    if (chosenVocab.length >= 3) break;
    const found = allVocab.find((v) => v.id === dueId);
    if (found && !usedVocabIds.has(found.id)) {
      usedVocabIds.add(found.id);
      chosenVocab.push({ item: found, isDue: true });
    }
  }

  if (chosenVocab.length < 3) {
    const learningPool = allVocab.filter(
      (v) => !usedVocabIds.has(v.id) && data.vocabProgress[v.id]?.status === 'learning'
    );
    for (const v of shuffle(learningPool)) {
      if (chosenVocab.length >= 3) break;
      usedVocabIds.add(v.id);
      chosenVocab.push({ item: v, isDue: false });
    }
  }

  if (chosenVocab.length < 3) {
    const levelPool = allVocab.filter(
      (v) => !usedVocabIds.has(v.id) && v.level === preferredLevel
    );
    for (const v of shuffle(levelPool)) {
      if (chosenVocab.length >= 3) break;
      usedVocabIds.add(v.id);
      chosenVocab.push({ item: v, isDue: false });
    }
  }

  for (const { item, isDue } of chosenVocab) {
    const distractors = shuffle(
      allVocab.filter((other) => other.id !== item.id && other.definition !== item.definition)
    )
      .slice(0, 3)
      .map((d) => d.definition);
    const options = shuffle([item.definition, ...distractors]);
    steps.push({
      kind: 'vocab',
      id: `mix-v-${item.id}`,
      item,
      options,
      answerIndex: options.indexOf(item.definition),
      isDue,
    });
  }

  // 2. Pick 3 grammar questions: missed grammar mistakes first -> next incomplete unit -> preferred level
  const chosenGrammar: {
    q: GrammarQuestion;
    lessonTitle: string;
    cefr: string;
    isMistakeReview: boolean;
  }[] = [];
  const usedQIds = new Set<string>();

  if (data.missedGrammarIds.length > 0) {
    const missed = getGrammarQuestionsByIds(data.missedGrammarIds);
    for (const mq of shuffle(missed)) {
      if (chosenGrammar.length >= 3) break;
      if (usedQIds.has(mq.id)) continue;
      usedQIds.add(mq.id);
      chosenGrammar.push({
        q: mq,
        lessonTitle: mq.lessonTitle,
        cefr: mq.cefr,
        isMistakeReview: true,
      });
    }
  }

  if (chosenGrammar.length < 3) {
    const candidateLessons = [
      ...ALL_GRAMMAR_LESSONS.filter(
        (l) => l.level === preferredLevel && !data.grammarProgress[l.id]?.completed
      ),
      ...ALL_GRAMMAR_LESSONS.filter((l) => l.level === preferredLevel),
      ...ALL_GRAMMAR_LESSONS,
    ];
    for (const lesson of candidateLessons) {
      if (chosenGrammar.length >= 3) break;
      for (const q of shuffle(lesson.questions)) {
        if (chosenGrammar.length >= 3) break;
        if (usedQIds.has(q.id)) continue;
        usedQIds.add(q.id);
        chosenGrammar.push({
          q,
          lessonTitle: lesson.title,
          cefr: lesson.cefr,
          isMistakeReview: false,
        });
      }
    }
  }

  for (const g of chosenGrammar) {
    steps.push({
      kind: 'grammar',
      id: `mix-g-${g.q.id}`,
      question: g.q,
      lessonTitle: g.lessonTitle,
      cefr: g.cefr,
      isMistakeReview: g.isMistakeReview,
    });
  }

  // 3. Pick 1 audio dictation exercise matching preferred level
  const completedSet = new Set(data.completedExercises);
  const dictationPool =
    DICTATION_EXERCISES.filter((d) => d.level === preferredLevel && !completedSet.has(d.id));
  const fallbackDictation = DICTATION_EXERCISES.filter((d) => d.level === preferredLevel);
  const pickPool = dictationPool.length > 0 ? dictationPool : fallbackDictation.length > 0 ? fallbackDictation : DICTATION_EXERCISES;
  const chosenDictation = pickPool[Math.floor(Math.random() * pickPool.length)];
  if (chosenDictation) {
    steps.push({
      kind: 'dictation',
      id: `mix-d-${chosenDictation.id}`,
      exercise: chosenDictation,
    });
  }

  return steps;
}

export const DailyMixModal: React.FC<DailyMixModalProps> = ({ open, onClose, store }) => {
  const {
    data,
    stats,
    updateVocabProgress,
    recordGrammarAnswer,
    recordExerciseComplete,
    logActivity,
  } = store;
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const dragControls = useDragControls();
  useScrollLock(open);

  const [steps, setSteps] = useState<MixStep[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [dictInput, setDictInput] = useState('');
  const [dictChecked, setDictChecked] = useState(false);
  const [dictMatchedPct, setDictMatchedPct] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [finished, setFinished] = useState(false);
  const [speakingTag, setSpeakingTag] = useState<string | null>(null);

  const playMixVoice = (tag: string, text: string, rate: number) => {
    setSpeakingTag(tag);
    speakText(text, {
      accent: data.audioPrefs.accent,
      rate,
      onEnd: () => setSpeakingTag((cur) => (cur === tag ? null : cur)),
      onError: () => setSpeakingTag((cur) => (cur === tag ? null : cur)),
    });
  };

  // Build fresh tailored mix whenever modal opens
  useEffect(() => {
    if (!open) {
      stopSpeaking();
      setSpeakingTag(null);
      return;
    }
    const generated = buildDailyMix(store);
    setSteps(generated);
    setStepIdx(0);
    setPickedOption(null);
    setDictInput('');
    setDictChecked(false);
    setDictMatchedPct(0);
    setCorrectCount(0);
    setEarnedXp(0);
    setFinished(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const currentStep = steps[stepIdx];
  const progressPct =
    steps.length > 0
      ? finished
        ? 100
        : Math.round(((stepIdx + (pickedOption !== null || dictChecked ? 1 : 0)) / steps.length) * 100)
      : 0;

  const dictationWordDiff = useMemo(() => {
    if (!currentStep || currentStep.kind !== 'dictation' || !dictChecked) return [];
    const expected = normalizeSentence(currentStep.exercise.sentence);
    const typed = normalizeSentence(dictInput);
    const typedSet = new Set(typed);
    return expected.map((word, i) => ({
      word,
      matched: typed[i] === word || typedSet.has(word),
    }));
  }, [currentStep, dictChecked, dictInput]);

  const handleChooseOption = (idx: number) => {
    if (!currentStep || pickedOption !== null) return;
    setPickedOption(idx);

    if (currentStep.kind === 'vocab') {
      const ok = idx === currentStep.answerIndex;
      updateVocabProgress(currentStep.item.id, { isCorrect: ok });
      if (ok) {
        setCorrectCount((c) => c + 1);
        setEarnedXp((xp) => xp + 5);
      }
    } else if (currentStep.kind === 'grammar') {
      const ok = idx === currentStep.question.answerIndex;
      recordGrammarAnswer(currentStep.question.id, ok);
      if (ok) {
        setCorrectCount((c) => c + 1);
        setEarnedXp((xp) => xp + 6);
        logActivity({ xp: 6, minutes: 0.6, questionsAnswered: 1 });
      } else {
        logActivity({ xp: 2, minutes: 0.6, questionsAnswered: 1 });
        setEarnedXp((xp) => xp + 2);
      }
    }
  };

  const handleCheckDictation = () => {
    if (!currentStep || currentStep.kind !== 'dictation' || dictChecked) return;
    const expected = normalizeSentence(currentStep.exercise.sentence);
    const typed = normalizeSentence(dictInput);
    const typedSet = new Set(typed);
    const matches = expected.filter((w, i) => typed[i] === w || typedSet.has(w)).length;
    const pct = expected.length > 0 ? Math.round((matches / expected.length) * 100) : 0;
    setDictMatchedPct(pct);
    setDictChecked(true);
    if (pct >= 70) {
      setCorrectCount((c) => c + 1);
      setEarnedXp((xp) => xp + 10);
      recordExerciseComplete(currentStep.exercise.id);
    } else {
      setEarnedXp((xp) => xp + 4);
      logActivity({ xp: 4, minutes: 1, questionsAnswered: 1 });
    }
  };

  const handleNextStep = () => {
    stopSpeaking();
    if (stepIdx + 1 >= steps.length) {
      logActivity({ xp: 15, minutes: 2 });
      setEarnedXp((xp) => xp + 15);
      setFinished(true);
      return;
    }
    setStepIdx((i) => i + 1);
    setPickedOption(null);
    setDictInput('');
    setDictChecked(false);
    setDictMatchedPct(0);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) return;
      const cur = steps[stepIdx];
      if (!cur || finished) return;
      if (cur.kind === 'vocab' || cur.kind === 'grammar') {
        if (pickedOption === null && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          const optsLen = cur.kind === 'vocab' ? cur.options.length : cur.question.options.length;
          if (idx < optsLen) {
            e.preventDefault();
            handleChooseOption(idx);
          }
        } else if (pickedOption !== null && e.key === 'Enter') {
          e.preventDefault();
          handleNextStep();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleRestartMix = () => {
    const fresh = buildDailyMix(store);
    setSteps(fresh);
    setStepIdx(0);
    setPickedOption(null);
    setDictInput('');
    setDictChecked(false);
    setDictMatchedPct(0);
    setCorrectCount(0);
    setEarnedXp(0);
    setFinished(false);
  };

  const accuracyPct = steps.length > 0 ? Math.round((correctCount / steps.length) * 100) : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="daily-mix-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed inset-0 z-50 overflow-hidden flex items-end sm:items-center justify-center p-0 sm:p-4 bg-scrim"
          role="dialog"
          aria-modal="true"
          aria-label={t('mix.title')}
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            key={isMobile ? 'daily-mix-sheet' : 'daily-mix-modal'}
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
            className="relative z-10 w-full max-w-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto overflow-x-hidden overscroll-contain rounded-t-[28px] sm:rounded-[28px] border-t sm:border border-rule bg-paper surface-float p-5 sm:p-8 space-y-6 pb-safe"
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

            {/* Header + Progress Bar */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('mix.badge')}</span>
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mt-0.5">
                    {t('mix.title')}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('common.close')}
                  className="min-h-[40px] min-w-[40px] shrink-0 flex items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono text-muted tabular-nums">
                  <span>
                    {finished
                      ? t('mix.completeBadge')
                      : t('mix.stepCounter', { cur: stepIdx + 1, total: steps.length })}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-accent">
                    <Zap className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    +{earnedXp} XP
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                  <AnimatedProgressFill percent={progressPct} className="bg-accent" />
                </div>
              </div>
            </div>

            {/* ACTIVE STEP */}
            {!finished && currentStep && (
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0.72, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={NATIVE_SPRING}
                className="space-y-5"
              >
                {/* STEP TYPE 1: VOCABULARY RECALL */}
                {currentStep.kind === 'vocab' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-rule bg-paper-2 p-5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-accent">
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {currentStep.isDue ? t('mix.dueWordTag') : t('mix.vocabTag')}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            playMixVoice('vocab', currentStep.item.word, data.audioPrefs.rate)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-3.5 py-1.5 text-xs font-bold text-ink hover:border-accent min-h-[38px]"
                        >
                          {speakingTag === 'vocab' ? (
                            <AudioWaveBars active className="text-accent" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          )}
                          <span>{t('common.listen')}</span>
                        </button>
                      </div>
                      <h3 className="font-display text-3xl font-extrabold text-ink tracking-tight">
                        {currentStep.item.word}
                      </h3>
                      <p className="font-mono text-xs text-muted">
                        {currentStep.item.ipa} · {currentStep.item.pos}
                      </p>
                      <p className="text-xs text-muted pt-1">{t('mix.chooseMeaning')}</p>
                    </div>

                    <div className="space-y-2.5">
                      {currentStep.options.map((opt, idx) => {
                        const isChosen = pickedOption === idx;
                        const isRight = idx === currentStep.answerIndex;
                        let style =
                          'border-rule bg-paper-2 text-ink hover:border-accent/60';
                        if (pickedOption !== null) {
                          if (isRight) style = 'border-ok bg-ok-soft text-ok-ink';
                          else if (isChosen) style = 'border-err bg-err-soft text-err-ink';
                          else style = 'border-rule bg-paper-2/50 text-muted opacity-70';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={pickedOption !== null}
                            onClick={() => handleChooseOption(idx)}
                            className={`w-full rounded-2xl border p-3.5 text-left text-sm font-medium flex items-center justify-between gap-3 transition-colors min-h-[48px] ${style}`}
                          >
                            <span className="leading-snug">{opt}</span>
                            {pickedOption !== null && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                            )}
                            {pickedOption !== null && isChosen && !isRight && (
                              <XCircle className="w-4 h-4 text-err shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {pickedOption !== null && (
                      <div className="rounded-2xl border border-rule bg-paper-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-ink-2 italic leading-relaxed">
                          “{currentStep.item.example}”
                        </p>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="btn-meadow inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold shrink-0 min-h-[42px]"
                        >
                          <span>{t('common.next')}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP TYPE 2: GRAMMAR QUESTION */}
                {currentStep.kind === 'grammar' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-rule bg-paper-2 p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span
                          className={`font-bold ${
                            currentStep.isMistakeReview ? 'text-warn' : 'text-accent'
                          }`}
                        >
                          {currentStep.isMistakeReview
                            ? t('mix.mistakeReviewTag')
                            : t('mix.grammarTag')}
                        </span>
                        <span aria-hidden="true" className="text-muted">·</span>
                        <span className="text-muted">
                          {currentStep.cefr} · {currentStep.lessonTitle}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-ink leading-snug">
                        {currentStep.question.prompt}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentStep.question.options.map((opt, idx) => {
                        const isChosen = pickedOption === idx;
                        const isRight = idx === currentStep.question.answerIndex;
                        let style =
                          'border-rule bg-paper-2 text-ink hover:border-accent/60';
                        if (pickedOption !== null) {
                          if (isRight) style = 'border-ok bg-ok-soft text-ok-ink';
                          else if (isChosen) style = 'border-err bg-err-soft text-err-ink';
                          else style = 'border-rule bg-paper-2/50 text-muted opacity-70';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={pickedOption !== null}
                            onClick={() => handleChooseOption(idx)}
                            className={`rounded-2xl border p-3.5 text-left text-sm font-semibold flex items-center justify-between gap-2 transition-colors min-h-[48px] ${style}`}
                          >
                            <span>{opt}</span>
                            {pickedOption !== null && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                            )}
                            {pickedOption !== null && isChosen && !isRight && (
                              <XCircle className="w-4 h-4 text-err shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {pickedOption !== null && (
                      <div className="rounded-2xl border border-rule bg-paper-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-ink-2 leading-relaxed">
                          {currentStep.question.explanation}
                        </p>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="btn-meadow inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold shrink-0 min-h-[42px]"
                        >
                          <span>{t('common.next')}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP TYPE 3: AUDIO DICTATION FINALE */}
                {currentStep.kind === 'dictation' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-rule bg-paper-2 p-5 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-bold text-accent">
                          <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('mix.dictationTag')}</span>
                        </span>
                        <span className="text-muted">
                          {currentStep.exercise.topic}
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-ink">
                        {t('mix.dictationPrompt')}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            playMixVoice('dict-normal', currentStep.exercise.sentence, data.audioPrefs.rate)
                          }
                          className="btn-meadow inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold min-h-[42px]"
                        >
                          {speakingTag === 'dict-normal' ? (
                            <AudioWaveBars active className="text-accent-ink" />
                          ) : (
                            <Volume2 className="w-4 h-4" aria-hidden="true" />
                          )}
                          <span>{t('mix.playAudio')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            playMixVoice('dict-slow', currentStep.exercise.sentence, 0.72)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-3.5 py-2 text-xs font-semibold text-ink hover:border-accent min-h-[42px]"
                        >
                          {speakingTag === 'dict-slow' && <AudioWaveBars active className="text-accent" />}
                          <span>{t('mix.playSlow')}</span>
                        </button>
                      </div>

                      <textarea
                        rows={2}
                        disabled={dictChecked}
                        value={dictInput}
                        onChange={(e) => setDictInput(e.target.value)}
                        placeholder={t('mix.dictationPlaceholder')}
                        className="w-full rounded-xl border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted outline-none focus:border-accent"
                      />
                    </div>

                    {!dictChecked ? (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          disabled={!dictInput.trim()}
                          onClick={handleCheckDictation}
                          className="btn-meadow inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold min-h-[44px] disabled:opacity-45"
                        >
                          <span>{t('listen.checkAnswers')}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-rule bg-paper-2 p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className={dictMatchedPct >= 70 ? 'text-ok' : 'text-warn-ink'}>
                            {t('common.score')}: {dictMatchedPct}%
                          </span>
                          <span className="text-muted font-normal">
                            {currentStep.exercise.focusNote}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed flex flex-wrap gap-1.5">
                          {dictationWordDiff.map((item, i) => (
                            <span
                              key={i}
                              className={
                                item.matched
                                  ? 'text-ok font-semibold'
                                  : 'text-err underline decoration-dotted underline-offset-4'
                              }
                            >
                              {item.word}
                            </span>
                          ))}
                        </p>
                        <div className="flex justify-end pt-1">
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="btn-meadow inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold min-h-[42px]"
                          >
                            <span>{t('mix.finishSession')}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* COMPLETION CELEBRATION */}
            {finished && (
              <motion.div
                initial={{ opacity: 0.6, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={NATIVE_SPRING}
                className="relative overflow-hidden rounded-3xl border border-rule bg-paper-2 p-6 sm:p-8 text-center space-y-5"
              >
                <CelebrationBurst active />
                <div className="relative z-10 space-y-2">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-soft text-accent mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                    {t('mix.completeTitle')}
                  </h3>
                  <p className="text-sm text-muted max-w-md mx-auto">
                    {t('mix.completeDesc')}
                  </p>
                </div>

                <div className="relative z-10 grid grid-cols-3 gap-2.5 max-w-md mx-auto">
                  <div className="rounded-2xl border border-rule bg-paper p-3">
                    <p className="font-display text-2xl font-extrabold text-accent tabular-nums">
                      +{earnedXp}
                    </p>
                    <p className="text-[11px] font-semibold text-muted">XP</p>
                  </div>
                  <div className="rounded-2xl border border-rule bg-paper p-3">
                    <p className="font-display text-2xl font-extrabold text-ink tabular-nums">
                      {accuracyPct}%
                    </p>
                    <p className="text-[11px] font-semibold text-muted">{t('dash.accuracy')}</p>
                  </div>
                  <div className="rounded-2xl border border-rule bg-paper p-3">
                    <p className="font-display text-2xl font-extrabold text-ink tabular-nums inline-flex items-center justify-center gap-1">
                      <Flame className="w-5 h-5 text-warn" />
                      {stats.streak}
                    </p>
                    <p className="text-[11px] font-semibold text-muted">{t('dash.streak')}</p>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleRestartMix}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper px-5 py-2.5 text-xs font-bold text-ink hover:border-accent min-h-[44px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t('mix.anotherRound')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-meadow rounded-full px-6 py-2.5 text-xs font-bold min-h-[44px]"
                  >
                    {t('common.done')}
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
