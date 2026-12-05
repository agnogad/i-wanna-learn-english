import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Headphones,
  History,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { getTodayKey } from '../hooks/useAppStore';
import type { ExamAttemptRecord, ExamPreset, Level } from '../types';
import { ALL_VOCABULARY } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS } from '../data/grammar';
import { READING_PASSAGES } from '../data/readingPassages';
import { DICTATION_EXERCISES } from '../data/exercises';
import { speakText, stopSpeaking } from '../utils/speech';
import { useI18n } from '../i18n';
import {
  AnimatedProgressFill,
  AudioWaveBars,
  CelebrationBurst,
  EASE_OUT_EXPO,
  TAB_SPRING,
} from './MotionPrimitives';
import type { DrillType } from './ExercisesView';

type ExamSection = 'vocab' | 'grammar' | 'reading' | 'listening';

interface ExamQuestionItem {
  id: string;
  section: ExamSection;
  level: Level;
  prompt: string;
  passageTitle?: string;
  passageText?: string;
  audioText?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

interface ExamSimulatorPanelProps {
  store: AppStore;
  initialLevel?: Level;
  onJumpToDrill?: (mode: DrillType, level: Level) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function computeScoreEquivalents(
  overallPct: number,
  difficulty: Level | 'mixed'
): {
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  ieltsBand: number;
  toeflScore: number;
  ydsScore: number;
} {
  // Scale raw percentage with difficulty tier so Beginner 100% maps realistically around B1/5.5
  // while Mixed/Advanced 95% maps up to C2/8.5–9.0.
  const floor = difficulty === 'advanced' ? 42 : difficulty === 'intermediate' ? 28 : difficulty === 'mixed' ? 18 : 10;
  const ceiling = difficulty === 'beginner' ? 62 : difficulty === 'intermediate' ? 84 : 100;
  const calibrated = Math.round(floor + (overallPct / 100) * (ceiling - floor));

  let cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' = 'A1';
  if (calibrated >= 92) cefr = 'C2';
  else if (calibrated >= 80) cefr = 'C1';
  else if (calibrated >= 66) cefr = 'B2';
  else if (calibrated >= 50) cefr = 'B1';
  else if (calibrated >= 34) cefr = 'A2';

  const rawIelts = 3.5 + (calibrated / 100) * 5.5;
  const ieltsBand = Math.min(9.0, Math.max(4.0, Math.round(rawIelts * 2) / 2));
  const toeflScore = Math.min(120, Math.max(24, Math.round(20 + (calibrated / 100) * 98)));
  const ydsScore = Math.min(100, Math.max(20, Math.round(15 + (calibrated / 100) * 84)));

  return { cefr, ieltsBand, toeflScore, ydsScore };
}

function buildExamQuestions(
  perSectionCount: number,
  difficulty: Level | 'mixed',
  preset: ExamPreset,
  isTr: boolean
): ExamQuestionItem[] {
  const filterByDifficulty = <T extends { level: Level }>(arr: T[]): T[] => {
    if (difficulty === 'mixed') return arr;
    const exact = arr.filter((item) => item.level === difficulty);
    return exact.length >= perSectionCount ? exact : arr;
  };

  // For IELTS / TOEFL / YDS academic presets when on mixed, slightly weight B1–C2 items
  const preferAcademic = <T extends { level: Level }>(arr: T[]): T[] => {
    if (difficulty !== 'mixed') return filterByDifficulty(arr);
    if (preset === 'general') return arr;
    const upper = arr.filter((i) => i.level !== 'beginner');
    return upper.length >= perSectionCount ? upper : arr;
  };

  // ── SECTION 1: VOCABULARY ───────────────────────────────────────────────────
  const vocabPool = shuffleArray(preferAcademic(ALL_VOCABULARY));
  const vocabQuestions: ExamQuestionItem[] = vocabPool.slice(0, perSectionCount).map((item, idx) => {
    const distractors = shuffleArray(
      ALL_VOCABULARY.filter((v) => v.id !== item.id && v.pos === item.pos)
    ).slice(0, 3);
    const fallbackDistractors =
      distractors.length === 3
        ? distractors
        : shuffleArray(ALL_VOCABULARY.filter((v) => v.id !== item.id)).slice(0, 3);

    const useClozeStyle = idx % 2 === 1 && item.example.toLowerCase().includes(item.word.toLowerCase());
    if (useClozeStyle) {
      const regex = new RegExp(`\\b${item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      const masked = item.example.replace(regex, '______');
      const choices = shuffleArray([item.word, ...fallbackDistractors.map((d) => d.word)]);
      return {
        id: `exam-v-${item.id}-${idx}`,
        section: 'vocab',
        level: item.level,
        prompt: isTr
          ? `Boşluğa anlamca en uygun kelimeyi seçin:\n“${masked}”`
          : `Choose the best word to complete the sentence:\n“${masked}”`,
        options: choices,
        answerIndex: choices.indexOf(item.word),
        explanation: `${item.word} (${item.ipa}): ${item.definition}`,
      };
    }

    const choices = shuffleArray([item.definition, ...fallbackDistractors.map((d) => d.definition)]);
    return {
      id: `exam-v-${item.id}-${idx}`,
      section: 'vocab',
      level: item.level,
      prompt: isTr
        ? `“${item.word}” (${item.pos}) kelimesinin en doğru tanımı hangisidir?`
        : `Which definition best matches “${item.word}” (${item.pos})?`,
      options: choices,
      answerIndex: choices.indexOf(item.definition),
      explanation: `${item.word} ${item.ipa} — “${item.example}”`,
    };
  });

  // ── SECTION 2: GRAMMAR ──────────────────────────────────────────────────────
  const grammarLessons = preferAcademic(ALL_GRAMMAR_LESSONS);
  const allGrammarPool = shuffleArray(
    grammarLessons.flatMap((lesson) =>
      lesson.questions.map((q) => ({
        ...q,
        level: lesson.level,
        lessonTitle: lesson.title,
      }))
    )
  );
  const grammarQuestions: ExamQuestionItem[] = allGrammarPool
    .slice(0, perSectionCount)
    .map((q, idx) => ({
      id: `exam-g-${q.id}-${idx}`,
      section: 'grammar',
      level: q.level,
      prompt: q.prompt,
      options: q.options,
      answerIndex: q.answerIndex,
      explanation: `${q.lessonTitle}: ${q.explanation}`,
    }));

  // ── SECTION 3: READING COMPREHENSION ────────────────────────────────────────
  const readingPool = shuffleArray(preferAcademic(READING_PASSAGES));
  const readingQuestions: ExamQuestionItem[] = [];
  for (const passage of readingPool) {
    if (readingQuestions.length >= perSectionCount) break;
    const excerpt = passage.paragraphs.slice(0, 3).join('\n\n');
    for (const q of passage.questions) {
      if (readingQuestions.length >= perSectionCount) break;
      readingQuestions.push({
        id: `exam-r-${passage.id}-${q.id}`,
        section: 'reading',
        level: passage.level,
        passageTitle: `${passage.title} (${passage.cefr})`,
        passageText: excerpt,
        prompt: q.prompt,
        options: q.options,
        answerIndex: q.answerIndex,
        explanation: q.explanation,
      });
    }
  }

  // ── SECTION 4: OFFLINE AUDIO LISTENING COMPREHENSION ────────────────────────
  const dictationPool = shuffleArray(preferAcademic(DICTATION_EXERCISES));
  const listeningQuestions: ExamQuestionItem[] = dictationPool
    .slice(0, perSectionCount)
    .map((dict, idx) => {
      const otherSentences = shuffleArray(
        DICTATION_EXERCISES.filter((d) => d.id !== dict.id)
      ).slice(0, 3);
      const options = shuffleArray([dict.sentence, ...otherSentences.map((o) => o.sentence)]);
      return {
        id: `exam-l-${dict.id}-${idx}`,
        section: 'listening',
        level: dict.level,
        audioText: dict.sentence,
        prompt: isTr
          ? 'Ses kaydını dikkatlice dinleyin ve duyduğunuz cümlenin birebir aynısını seçin.'
          : 'Listen carefully to the audio clip and select the exact sentence spoken.',
        options,
        answerIndex: options.indexOf(dict.sentence),
        explanation: `${dict.focusNote} — “${dict.sentence}”`,
      };
    });

  return [...vocabQuestions, ...grammarQuestions, ...readingQuestions, ...listeningQuestions];
}

const PRESET_META: {
  id: ExamPreset;
  name: string;
  tag: { en: string; tr: string };
  desc: { en: string; tr: string };
  scale: string;
}[] = [
  {
    id: 'ielts',
    name: 'IELTS Academic',
    tag: { en: 'Band 4.0–9.0', tr: 'Band 4.0–9.0' },
    desc: {
      en: 'Academic lexical range, complex grammar, reading analysis & listening.',
      tr: 'Akademik kelime, ileri dilbilgisi, okuma analizi ve dinleme.',
    },
    scale: 'Band / 9.0',
  },
  {
    id: 'toefl',
    name: 'TOEFL iBT',
    tag: { en: 'Score 0–120', tr: 'Puan 0–120' },
    desc: {
      en: 'University-style comprehension, structure accuracy & spoken recognition.',
      tr: 'Üniversite düzeyi anlama, yapısal doğruluk ve dinleme tanıma.',
    },
    scale: 'Score / 120',
  },
  {
    id: 'yds',
    name: 'YDS / YÖKDİL',
    tag: { en: 'Puan 0–100', tr: 'Puan 0–100' },
    desc: {
      en: 'High-precision vocabulary, clause connectors, academic reading & review.',
      tr: 'Yüksek hassasiyetli kelime, bağlaçlar, akademik okuma ve deneme puanı.',
    },
    scale: 'Puan / 100',
  },
  {
    id: 'general',
    name: 'CEFR Diagnostic',
    tag: { en: 'A1–C2 Full', tr: 'A1–C2 Tam' },
    desc: {
      en: 'Balanced 4-skill mock exam across everyday and formal English.',
      tr: 'Günlük ve resmi İngilizceyi dengeleyen 4 becerili tam deneme.',
    },
    scale: 'CEFR A1–C2',
  },
];

export const ExamSimulatorPanel: React.FC<ExamSimulatorPanelProps> = ({
  store,
  initialLevel = 'intermediate',
  onJumpToDrill,
}) => {
  const { lang } = useI18n();
  const isTr = lang === 'tr';
  const { data, recordExamAttempt } = store;

  // Setup state
  const [preset, setPreset] = useState<ExamPreset>('ielts');
  const [lengthMode, setLengthMode] = useState<'quick' | 'full'>('quick');
  const [difficulty, setDifficulty] = useState<Level | 'mixed'>(
    initialLevel ? initialLevel : 'mixed'
  );

  // Active exam state
  const [phase, setPhase] = useState<'setup' | 'running' | 'results'>('setup');
  const [questions, setQuestions] = useState<ExamQuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(12 * 60);
  const [totalSeconds, setTotalSeconds] = useState<number>(12 * 60);
  const [speakingAudio, setSpeakingAudio] = useState<'normal' | 'slow' | null>(null);
  const [latestResult, setLatestResult] = useState<ExamAttemptRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('wrong');
  const [showReview, setShowReview] = useState<boolean>(false);

  const sectionLabel = useCallback(
    (sec: ExamSection): string => {
      if (sec === 'vocab') return isTr ? 'Kelime' : 'Vocabulary';
      if (sec === 'grammar') return isTr ? 'Dilbilgisi' : 'Grammar';
      if (sec === 'reading') return isTr ? 'Okuma' : 'Reading';
      return isTr ? 'Dinleme' : 'Listening';
    },
    [isTr]
  );

  const finishExam = useCallback(
    (currentAnswers: Record<string, number>, remainingSec: number) => {
      stopSpeaking();
      setSpeakingAudio(null);

      const calcSec = (sec: ExamSection) => {
        const items = questions.filter((q) => q.section === sec);
        if (items.length === 0) return 0;
        const ok = items.filter((q) => currentAnswers[q.id] === q.answerIndex).length;
        return Math.round((ok / items.length) * 100);
      };

      const correctCount = questions.filter((q) => currentAnswers[q.id] === q.answerIndex).length;
      const totalQuestions = Math.max(1, questions.length);
      const overallPct = Math.round((correctCount / totalQuestions) * 100);
      const eq = computeScoreEquivalents(overallPct, difficulty);

      const attempt: ExamAttemptRecord = {
        id: `exam-${Date.now()}`,
        date: getTodayKey(),
        preset,
        level: difficulty,
        totalQuestions,
        correctCount,
        overallPct,
        durationSec: Math.max(10, totalSeconds - remainingSec),
        cefr: eq.cefr,
        ieltsBand: eq.ieltsBand,
        toeflScore: eq.toeflScore,
        ydsScore: eq.ydsScore,
        sectionScores: {
          vocab: calcSec('vocab'),
          grammar: calcSec('grammar'),
          reading: calcSec('reading'),
          listening: calcSec('listening'),
        },
      };

      recordExamAttempt(attempt);
      setLatestResult(attempt);
      setPhase('results');
      setShowReview(false);
    },
    [difficulty, preset, questions, recordExamAttempt, totalSeconds]
  );

  // Live countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishExam(answers, 0);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, secondsLeft, answers, finishExam]);

  // Stop speech when changing questions or unmounting
  useEffect(() => {
    stopSpeaking();
    setSpeakingAudio(null);
  }, [currentIdx, phase]);

  useEffect(() => () => stopSpeaking(), []);

  const handleStartExam = () => {
    const perSec = lengthMode === 'quick' ? 4 : 7;
    const duration = lengthMode === 'quick' ? 12 * 60 : 22 * 60;
    const generated = buildExamQuestions(perSec, difficulty, preset, isTr);
    setQuestions(generated);
    setAnswers({});
    setCurrentIdx(0);
    setTotalSeconds(duration);
    setSecondsLeft(duration);
    setLatestResult(null);
    setPhase('running');
  };

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const weakestSection = useMemo(() => {
    if (!latestResult) return null;
    const entries: { key: ExamSection; pct: number; drill: DrillType }[] = [
      { key: 'vocab', pct: latestResult.sectionScores.vocab, drill: 'cloze' },
      { key: 'grammar', pct: latestResult.sectionScores.grammar, drill: 'error' },
      { key: 'reading', pct: latestResult.sectionScores.reading, drill: 'reading' },
      { key: 'listening', pct: latestResult.sectionScores.listening, drill: 'dictation' },
    ];
    return entries.sort((a, b) => a.pct - b.pct)[0];
  }, [latestResult]);

  // ── PHASE 1: SETUP STUDIO ───────────────────────────────────────────────────
  if (phase === 'setup') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-accent">
                {isTr ? 'Süreli 4 Becerili Deneme Simülatörü' : 'Timed 4-Skill Mock Exam Simulator'}
              </p>
              <h2 className="font-display text-2xl font-bold text-ink tracking-tight">
                {isTr ? 'IELTS · TOEFL · YDS Deneme Sınavı' : 'IELTS · TOEFL · YDS Mock Exam'}
              </h2>
              <p className="text-sm text-muted max-w-2xl">
                {isTr
                  ? 'Kelime, Dilbilgisi, Okuma ve Sesli Dinleme bölümlerinden oluşan gerçekçi deneme sınavını çöz; sonunda CEFR, IELTS Band, TOEFL iBT ve YDS tahmini puan karneni anında al.'
                  : 'Take a realistic timed mock exam covering Vocabulary, Grammar, Reading, and Offline Listening to receive an instant CEFR, IELTS Band, TOEFL iBT, and YDS diagnostic scorecard.'}
              </p>
            </div>
            <div className="text-right shrink-0">
              <span className="font-mono text-xs text-muted tabular-nums">
                {isTr
                  ? `${data.examHistory.length} tamamlanan sınav`
                  : `${data.examHistory.length} exams completed`}
              </span>
            </div>
          </div>

          {/* Exam Format Selector */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-ink-2">
              {isTr ? '1. Sınav Formatı Seç' : '1. Choose Exam Format'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PRESET_META.map((item) => {
                const active = preset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreset(item.id)}
                    className={`rounded-2xl border p-4 text-left transition-colors flex flex-col justify-between gap-2 min-h-[116px] ${
                      active
                        ? 'border-accent bg-accent-soft/65 ring-1 ring-accent/25'
                        : 'border-rule bg-paper hover:border-accent/50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className={`text-sm font-bold ${active ? 'text-accent-soft-ink' : 'text-ink'}`}>
                          {item.name}
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed">
                        {isTr ? item.desc.tr : item.desc.en}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      {isTr ? item.tag.tr : item.tag.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Length & Difficulty Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-ink-2">
                {isTr ? '2. Sınav Uzunluğu ve Süre' : '2. Exam Length & Timer'}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    {
                      id: 'quick',
                      title: isTr ? 'Hızlı Deneme' : 'Quick Mock',
                      meta: isTr ? '16 soru · 12 dk' : '16 Qs · 12 min',
                    },
                    {
                      id: 'full',
                      title: isTr ? 'Tam Deneme' : 'Full Mock',
                      meta: isTr ? '28 soru · 22 dk' : '28 Qs · 22 min',
                    },
                  ] as const
                ).map((opt) => {
                  const active = lengthMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLengthMode(opt.id)}
                      className={`rounded-xl border px-3.5 py-3 text-left transition-colors ${
                        active
                          ? 'border-accent bg-accent-soft/65 text-accent-soft-ink'
                          : 'border-rule bg-paper text-ink hover:border-accent/45'
                      }`}
                    >
                      <p className="text-sm font-bold">{opt.title}</p>
                      <p className="font-mono text-[11px] text-muted mt-0.5">{opt.meta}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-ink-2">
                {isTr ? '3. Seviye Havuzu' : '3. Difficulty Pool'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    { id: 'mixed', label: isTr ? 'Karma' : 'Mixed' },
                    { id: 'beginner', label: 'A1–A2' },
                    { id: 'intermediate', label: 'B1–B2' },
                    { id: 'advanced', label: 'C1–C2' },
                  ] as const
                ).map((lvl) => {
                  const active = difficulty === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setDifficulty(lvl.id)}
                      className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-colors min-h-[44px] ${
                        active
                          ? 'border-accent bg-accent text-accent-ink'
                          : 'border-rule bg-paper text-ink-2 hover:border-accent/45'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section Breakdown Preview + Launch CTA */}
          <div className="pt-4 border-t border-rule-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                {sectionLabel('vocab')} ({lengthMode === 'quick' ? 4 : 7})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-accent" />
                {sectionLabel('grammar')} ({lengthMode === 'quick' ? 4 : 7})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-accent" />
                {sectionLabel('reading')} ({lengthMode === 'quick' ? 4 : 7})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="w-3.5 h-3.5 text-accent" />
                {sectionLabel('listening')} ({lengthMode === 'quick' ? 4 : 7})
              </span>
            </div>

            <button
              type="button"
              onClick={handleStartExam}
              className="btn-meadow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold min-h-[46px] shrink-0"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isTr ? 'Deneme Sınavını Başlat' : 'Start Timed Exam'}</span>
            </button>
          </div>
        </div>

        {/* Past Exam History */}
        {data.examHistory.length > 0 && (
          <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-accent" />
                <h3 className="font-display text-base font-bold text-ink">
                  {isTr ? 'Geçmiş Sınav Karneleri' : 'Recent Exam History'}
                </h3>
              </div>
              <span className="font-mono text-xs text-muted tabular-nums">
                {isTr ? `Son ${Math.min(5, data.examHistory.length)} deneme` : `Last ${Math.min(5, data.examHistory.length)} attempts`}
              </span>
            </div>

            <div className="divide-y divide-rule-2">
              {data.examHistory.slice(0, 5).map((rec) => (
                <div
                  key={rec.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-ink uppercase">{rec.preset}</span>
                      <span className="font-mono text-xs text-accent font-semibold">CEFR {rec.cefr}</span>
                      <span className="text-xs text-muted">· {rec.date}</span>
                    </div>
                    <p className="text-xs text-muted font-mono tabular-nums">
                      IELTS {rec.ieltsBand.toFixed(1)} · TOEFL {rec.toeflScore}/120 · YDS {rec.ydsScore}/100
                    </p>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <p className="text-sm font-bold text-ink">{rec.overallPct}%</p>
                    <p className="text-[11px] text-muted">
                      {rec.correctCount}/{rec.totalQuestions} · {formatTimer(rec.durationSec)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── PHASE 2: LIVE TIMED EXAM RUNNER ─────────────────────────────────────────
  if (phase === 'running' && currentQuestion) {
    const picked = answers[currentQuestion.id];
    const timerUrgent = secondsLeft < 60;
    const timerWarn = secondsLeft >= 60 && secondsLeft < 180;
    const progressPct = Math.round(((currentIdx + 1) / Math.max(1, questions.length)) * 100);

    return (
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Top Live Exam HUD */}
        <div className="rounded-2xl border border-rule bg-paper-2 surface-card px-4 sm:px-5 py-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wide text-accent">
                {preset}
              </span>
              <span className="text-xs text-muted">·</span>
              <span className="text-xs font-semibold text-ink">
                {sectionLabel(currentQuestion.section)}
              </span>
              <span className="text-xs text-muted font-mono tabular-nums">
                · {currentIdx + 1} / {questions.length}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${
                  timerUrgent ? 'text-err' : timerWarn ? 'text-warn' : 'text-ink'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => finishExam(answers, secondsLeft)}
                className="rounded-xl bg-accent text-accent-ink px-3.5 py-1.5 text-xs font-bold hover:opacity-90 transition-opacity min-h-[36px]"
              >
                {isTr ? `Sınavı Bitir (${answeredCount}/${questions.length})` : `Submit (${answeredCount}/${questions.length})`}
              </button>
            </div>
          </div>

          <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
            <AnimatedProgressFill percent={progressPct} className="bg-accent" />
          </div>

          {/* Question Navigator Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Question ${idx + 1}`}
                  className={`w-8 h-8 rounded-lg font-mono text-xs font-bold shrink-0 transition-colors ${
                    isCurrent
                      ? 'bg-accent text-accent-ink'
                      : isAnswered
                        ? 'bg-accent-soft text-accent-soft-ink border border-accent/40'
                        : 'bg-paper border border-rule text-muted hover:text-ink'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Card (2-column when Reading passage is present) */}
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0.25, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
          className={`grid grid-cols-1 gap-4 ${currentQuestion.passageText ? 'lg:grid-cols-12' : ''}`}
        >
          {/* Reading Passage Pane */}
          {currentQuestion.passageText && (
            <div className="lg:col-span-6 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-3 max-h-[460px] overflow-y-auto">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-rule-2">
                <span className="text-xs font-semibold text-accent">
                  {isTr ? 'Okuma Parçası' : 'Reading Passage'}
                </span>
                <span className="text-xs font-semibold text-ink truncate">
                  {currentQuestion.passageTitle}
                </span>
              </div>
              <div className="space-y-3 text-sm text-ink-2 leading-relaxed whitespace-pre-line">
                {currentQuestion.passageText}
              </div>
            </div>
          )}

          {/* Active Question Pane */}
          <div
            className={`${
              currentQuestion.passageText ? 'lg:col-span-6' : ''
            } rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-7 space-y-5`}
          >
            {/* Listening Audio Player */}
            {currentQuestion.section === 'listening' && currentQuestion.audioText && (
              <div className="rounded-xl border border-rule bg-paper p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center shrink-0">
                    {speakingAudio ? <AudioWaveBars active /> : <Headphones className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">
                      {isTr ? 'Sesli Dinleme Kaydı' : 'Audio Listening Clip'}
                    </p>
                    <p className="text-xs text-muted">
                      {isTr ? 'İstediğin kadar tekrar dinleyebilirsin' : 'Replay as needed before answering'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSpeakingAudio('normal');
                      speakText(currentQuestion.audioText!, {
                        accent: data.audioPrefs.accent,
                        rate: 0.94,
                        onEnd: () => setSpeakingAudio(null),
                        onError: () => setSpeakingAudio(null),
                      });
                    }}
                    className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold min-h-[38px]"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isTr ? 'Dinle (1.0×)' : 'Play (1.0×)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSpeakingAudio('slow');
                      speakText(currentQuestion.audioText!, {
                        accent: data.audioPrefs.accent,
                        rate: 0.72,
                        onEnd: () => setSpeakingAudio(null),
                        onError: () => setSpeakingAudio(null),
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink hover:border-accent/60 min-h-[38px]"
                  >
                    <span className="font-mono text-accent">0.7×</span>
                    <span>{isTr ? 'Yavaş' : 'Slow'}</span>
                  </button>
                </div>
              </div>
            )}

            <p className="text-base sm:text-lg font-semibold text-ink leading-relaxed whitespace-pre-line">
              {currentQuestion.prompt}
            </p>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const selected = picked === idx;
                const letter = ['A', 'B', 'C', 'D'][idx] ?? String(idx + 1);
                return (
                  <button
                    key={`${currentQuestion.id}-opt-${idx}`}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: idx,
                      }))
                    }
                    className={`w-full rounded-xl border px-4 py-3.5 text-left transition-colors flex items-start gap-3 min-h-[50px] ${
                      selected
                        ? 'border-accent bg-accent-soft/70 text-ink ring-1 ring-accent/30'
                        : 'border-rule bg-paper text-ink-2 hover:border-accent/50 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        selected ? 'bg-accent text-accent-ink' : 'bg-paper-2 text-muted border border-rule'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Prev / Next Controls */}
            <div className="pt-3 border-t border-rule-2 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-4 py-2 text-xs font-semibold text-ink disabled:opacity-40 min-h-[42px]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{isTr ? 'Önceki' : 'Previous'}</span>
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-ink text-paper px-5 py-2 text-xs sm:text-sm font-semibold hover:opacity-90 min-h-[42px]"
                >
                  <span>{isTr ? 'Sonraki Soru' : 'Next Question'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => finishExam(answers, secondsLeft)}
                  className="btn-meadow inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs sm:text-sm font-bold min-h-[42px]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isTr ? 'Sınavı Tamamla ve Puanla' : 'Finish & Score Exam'}</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── PHASE 3: DIAGNOSTIC SCORECARD ───────────────────────────────────────────
  if (!latestResult) return null;

  const primaryHeadline = (() => {
    if (latestResult.preset === 'ielts') return `Band ${latestResult.ieltsBand.toFixed(1)}`;
    if (latestResult.preset === 'toefl') return `${latestResult.toeflScore} / 120`;
    if (latestResult.preset === 'yds') return `${latestResult.ydsScore} / 100`;
    return `CEFR ${latestResult.cefr}`;
  })();

  const reviewItems =
    reviewFilter === 'wrong'
      ? questions.filter((q) => answers[q.id] !== q.answerIndex)
      : questions;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
        <CelebrationBurst active={latestResult.overallPct >= 70} />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-rule-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-accent">
              <Award className="w-4 h-4" />
              <span>
                {isTr ? 'Sınav Karnesi Hazır' : 'Diagnostic Scorecard Ready'} · {latestResult.preset.toUpperCase()}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-tight tabular-nums">
              {primaryHeadline}
            </h2>
            <p className="text-sm text-muted">
              {isTr
                ? `${latestResult.correctCount}/${latestResult.totalQuestions} doğru (%${latestResult.overallPct}) · Süre: ${formatTimer(latestResult.durationSec)}`
                : `${latestResult.correctCount}/${latestResult.totalQuestions} correct (${latestResult.overallPct}%) · Time: ${formatTimer(latestResult.durationSec)}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-2 rounded-xl border border-rule bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:border-accent/60 min-h-[42px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isTr ? 'Yeni Deneme' : 'New Mock Exam'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowReview((v) => !v)}
              className="rounded-xl bg-accent text-accent-ink px-4 py-2.5 text-xs font-bold hover:opacity-90 min-h-[42px]"
            >
              {showReview
                ? isTr
                  ? 'Soru İncelemeyi Gizle'
                  : 'Hide Answer Review'
                : isTr
                  ? 'Cevapları İncele'
                  : 'Review Answers'}
            </button>
          </div>
        </div>

        {/* Cross-Exam Score Equivalents Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'CEFR', val: latestResult.cefr },
            { label: 'IELTS Band', val: latestResult.ieltsBand.toFixed(1) },
            { label: 'TOEFL iBT', val: `${latestResult.toeflScore}/120` },
            { label: 'YDS / YÖKDİL', val: `${latestResult.ydsScore}/100` },
          ].map((box) => (
            <div
              key={box.label}
              className="rounded-xl border border-rule bg-paper px-4 py-3 text-center"
            >
              <p className="text-[11px] font-medium text-muted">{box.label}</p>
              <p className="font-display text-xl font-extrabold text-ink tabular-nums mt-0.5">
                {box.val}
              </p>
            </div>
          ))}
        </div>

        {/* 4-Section Accuracy Bars */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-ink">
            {isTr ? 'Bölüm Bazlı Başarı Dağılımı' : 'Section Breakdown'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {(
              [
                { key: 'vocab', pct: latestResult.sectionScores.vocab },
                { key: 'grammar', pct: latestResult.sectionScores.grammar },
                { key: 'reading', pct: latestResult.sectionScores.reading },
                { key: 'listening', pct: latestResult.sectionScores.listening },
              ] as const
            ).map((sec) => (
              <div
                key={sec.key}
                className="rounded-xl border border-rule bg-paper p-3.5 space-y-2"
              >
                <div className="flex items-baseline justify-between text-xs font-semibold">
                  <span className="text-ink">{sectionLabel(sec.key)}</span>
                  <span
                    className={`font-mono tabular-nums ${
                      sec.pct >= 75 ? 'text-ok' : sec.pct >= 50 ? 'text-accent' : 'text-warn'
                    }`}
                  >
                    {sec.pct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                  <AnimatedProgressFill
                    percent={sec.pct}
                    className={sec.pct >= 75 ? 'bg-ok' : sec.pct >= 50 ? 'bg-accent' : 'bg-warn'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weakest Skill Coaching Callout */}
        {weakestSection && (
          <div className="rounded-xl border border-accent/35 bg-accent-soft/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-accent-soft-ink">
                {isTr ? 'Öncelikli Gelişim Alanı' : 'Priority Focus Area'}: {sectionLabel(weakestSection.key)} ({weakestSection.pct}%)
              </p>
              <p className="text-xs text-muted">
                {isTr
                  ? 'En hızlı puan artışı için bu bölümdeki pratik laboratuvarında 10 dakikalık hedef çalışma yap.'
                  : 'Spend 10 focused minutes in this skill lab to get the fastest band boost on your next mock.'}
              </p>
            </div>
            {onJumpToDrill && (
              <button
                type="button"
                onClick={() =>
                  onJumpToDrill(
                    weakestSection.drill,
                    difficulty === 'mixed' ? 'intermediate' : difficulty
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent text-accent-ink px-4 py-2 text-xs font-bold shrink-0 min-h-[38px]"
              >
                <span>{isTr ? 'Hedef Pratiğe Git' : 'Train This Skill'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Expandable Answer Review */}
      {showReview && (
        <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule-2">
            <h3 className="font-display text-base font-bold text-ink">
              {isTr ? 'Soru Bazlı Çözüm İncelemesi' : 'Question-by-Question Review'}
            </h3>
            <div className="inline-flex items-center p-1 rounded-xl border border-rule bg-paper">
              {(
                [
                  { id: 'wrong', label: isTr ? 'Sadece Yanlışlar' : 'Mistakes Only' },
                  { id: 'all', label: isTr ? 'Tüm Sorular' : 'All Questions' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`relative px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                    reviewFilter === tab.id ? 'text-accent-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {reviewFilter === tab.id && (
                    <motion.span
                      layoutId="exam-review-filter"
                      transition={TAB_SPRING}
                      className="absolute inset-0 rounded-lg bg-accent"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {reviewItems.length === 0 ? (
            <p className="text-sm text-ok font-semibold py-4 text-center">
              {isTr ? 'Harika! Hiç yanlış cevabın yok.' : 'Flawless run! Zero mistakes to review.'}
            </p>
          ) : (
            <div className="divide-y divide-rule-2">
              {reviewItems.map((q) => {
                const picked = answers[q.id];
                const isRight = picked === q.answerIndex;
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-ink whitespace-pre-line">
                        <span className="text-xs font-mono text-accent mr-2">
                          [{sectionLabel(q.section)}]
                        </span>
                        {q.prompt}
                      </p>
                      {isRight ? (
                        <CheckCircle2 className="w-4 h-4 text-ok shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-err shrink-0 mt-0.5" />
                      )}
                    </div>
                    <div className="text-xs space-y-1">
                      {!isRight && (
                        <p className="text-err">
                          {isTr ? 'Senin cevabın: ' : 'Your answer: '}
                          <span className="font-semibold">
                            {picked !== undefined ? q.options[picked] : isTr ? '(Boş bırakıldı)' : '(Skipped)'}
                          </span>
                        </p>
                      )}
                      <p className="text-ok">
                        {isTr ? 'Doğru cevap: ' : 'Correct answer: '}
                        <span className="font-semibold">{q.options[q.answerIndex]}</span>
                      </p>
                      <p className="text-muted leading-relaxed pt-0.5">{q.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
