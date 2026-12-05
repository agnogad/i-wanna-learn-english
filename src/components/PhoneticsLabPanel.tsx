import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Ear,
  Flame,
  MessageCircle,
  RefreshCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level } from '../types';
import {
  CONNECTED_SPEECH_ITEMS,
  IPA_PHONEMES,
  TONGUE_TWISTERS,
  type IpaPhoneme,
  type PhonemeGroup,
} from '../data/phoneticsLab';
import { speakText } from '../utils/speech';
import { useI18n } from '../i18n';
import { AudioWaveBars, EASE_OUT_EXPO, TAB_SPRING } from './MotionPrimitives';

type PhoneticsMode = 'chart' | 'connected' | 'twisters' | 'quiz';

interface PhoneticsLabPanelProps {
  store: AppStore;
  accent: 'en-US' | 'en-GB';
}

function buildQuizQuestion(): {
  target: IpaPhoneme;
  word: string;
  wordIpa: string;
  options: IpaPhoneme[];
} {
  const target = IPA_PHONEMES[Math.floor(Math.random() * IPA_PHONEMES.length)];
  const example = target.examples[Math.floor(Math.random() * target.examples.length)];
  const sameGroup = IPA_PHONEMES.filter((p) => p.id !== target.id && p.group === target.group);
  const distractors: IpaPhoneme[] = [];
  const pool = [...sameGroup];
  while (distractors.length < 3 && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    distractors.push(pool.splice(idx, 1)[0]);
  }
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, word: example.word, wordIpa: example.ipa, options };
}

export const PhoneticsLabPanel: React.FC<PhoneticsLabPanelProps> = ({ store, accent }) => {
  const { lang } = useI18n();
  const isTr = lang === 'tr';

  const [mode, setMode] = useState<PhoneticsMode>('chart');
  const [groupFilter, setGroupFilter] = useState<'all' | 'vowels' | 'consonants'>('all');
  const [selectedId, setSelectedId] = useState<string>(IPA_PHONEMES[0].id);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  // Connected speech filter
  const [csFilter, setCsFilter] = useState<
    'all' | 'reduction' | 'linking' | 'assimilation' | 'elision' | 'weak-form'
  >('all');

  // Tongue twisters state
  const [ttLevel, setTtLevel] = useState<'all' | Level>('all');
  const [ttReps, setTtReps] = useState<Record<string, number>>({});

  // Ear Quiz state
  const [quizItem, setQuizItem] = useState(() => buildQuizQuestion());
  const [quizPickedId, setQuizPickedId] = useState<string | null>(null);
  const [quizRevealWord, setQuizRevealWord] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<{ right: number; total: number }>({ right: 0, total: 0 });

  const selectedPhoneme = useMemo(
    () => IPA_PHONEMES.find((p) => p.id === selectedId) ?? IPA_PHONEMES[0],
    [selectedId]
  );

  const monophthongs = useMemo(
    () => IPA_PHONEMES.filter((p) => p.group === 'monophthong'),
    []
  );
  const diphthongs = useMemo(
    () => IPA_PHONEMES.filter((p) => p.group === 'diphthong'),
    []
  );
  const consonants = useMemo(
    () => IPA_PHONEMES.filter((p) => p.group === 'consonant'),
    []
  );

  const filteredConnected = useMemo(() => {
    if (csFilter === 'all') return CONNECTED_SPEECH_ITEMS;
    return CONNECTED_SPEECH_ITEMS.filter((c) => c.category === csFilter);
  }, [csFilter]);

  const filteredTwisters = useMemo(() => {
    if (ttLevel === 'all') return TONGUE_TWISTERS;
    return TONGUE_TWISTERS.filter((item) => item.level === ttLevel);
  }, [ttLevel]);

  const playAudio = (key: string, text: string, rate = 0.9) => {
    setSpeakingKey(key);
    speakText(text, {
      accent,
      rate,
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
      onError: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    });
  };

  const handleSelectPhoneme = (p: IpaPhoneme) => {
    setSelectedId(p.id);
    playAudio(`tile-${p.id}`, p.examples[0].word, 0.85);
  };

  const handleCompleteTwisterRep = (id: string) => {
    setTtReps((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    store.logActivity({ xp: 5, minutes: 1 });
  };

  const handlePickQuiz = (id: string) => {
    if (quizPickedId !== null) return;
    setQuizPickedId(id);
    setQuizRevealWord(true);
    const isRight = id === quizItem.target.id;
    setQuizScore((prev) => ({
      right: prev.right + (isRight ? 1 : 0),
      total: prev.total + 1,
    }));
    if (isRight) {
      store.logActivity({ xp: 5, questionsAnswered: 1 });
    }
  };

  const handleNextQuiz = () => {
    const next = buildQuizQuestion();
    setQuizItem(next);
    setQuizPickedId(null);
    setQuizRevealWord(false);
    playAudio('quiz-word', next.word, 0.88);
  };

  const renderGroupGrid = (title: string, subtitle: string, items: IpaPhoneme[], group: PhonemeGroup) => (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-bold text-ink">{title}</h3>
        <span className="text-[11px] text-muted">{subtitle}</span>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
        {items.map((p) => {
          const active = selectedPhoneme.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPhoneme(p)}
              className={`relative rounded-xl border px-2 py-2.5 text-center transition-colors flex flex-col items-center justify-center gap-0.5 min-h-[68px] ${
                active
                  ? 'border-accent bg-accent text-accent-ink shadow-xs'
                  : 'border-rule bg-paper hover:border-accent/60 text-ink'
              }`}
            >
              {group === 'consonant' && (
                <span
                  title={
                    p.voiced
                      ? isTr
                        ? 'Ötümlü (titreşimli)'
                        : 'Voiced'
                      : isTr
                        ? 'Ötümsüz'
                        : 'Voiceless'
                  }
                  className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full ${
                    p.voiced
                      ? active
                        ? 'bg-accent-ink'
                        : 'bg-accent'
                      : active
                        ? 'border border-accent-ink/70'
                        : 'border border-muted/60'
                  }`}
                />
              )}
              <span className="font-mono text-lg sm:text-xl font-bold leading-none">
                {p.symbol}
              </span>
              <span
                className={`text-[11px] truncate max-w-full ${
                  active ? 'text-accent-ink/85' : 'text-muted'
                }`}
              >
                {p.examples[0].word}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-ink">
            {isTr ? '44 Sesli IPA Fonetik ve Doğal Konuşma Stüdyosu' : '44-Sound IPA Phonetics & Connected Speech Lab'}
          </h2>
          <p className="text-xs text-muted mt-0.5">
            {isTr
              ? 'İngilizcedeki tüm 44 IPA sesini, ağız-dil ipuçlarını, doğal konuşma kısaltmalarını ve tekerlemeleri sesli çalış.'
              : 'Explore all 44 English IPA phonemes with articulation guides, real-world connected speech, tongue twisters, and ear training.'}
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-xl border border-rule bg-paper-2 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'chart', label: isTr ? 'IPA Tablosu (44)' : 'IPA Chart (44)' },
              { id: 'connected', label: isTr ? 'Doğal Konuşma (16)' : 'Connected Speech (16)' },
              { id: 'twisters', label: isTr ? 'Tekerlemeler (12)' : 'Tongue Twisters (12)' },
              { id: 'quiz', label: isTr ? 'Kulak Testi' : 'Ear Quiz' },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors min-h-[34px] ${
                  active ? 'text-accent-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="phonetics-submode-pill"
                    transition={TAB_SPRING}
                    className="absolute inset-0 rounded-lg bg-accent"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── MODE 1: INTERACTIVE 44-SOUND IPA CHART ─────────────────────────────── */}
      {mode === 'chart' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Interactive Sound Grids */}
          <div className="lg:col-span-7 rounded-2xl border border-rule bg-paper-2 surface-card p-4 sm:p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule-2">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: isTr ? 'Tümü (44)' : 'All (44)' },
                    { id: 'vowels', label: isTr ? 'Ünlüler (20)' : 'Vowels (20)' },
                    { id: 'consonants', label: isTr ? 'Ünsüzler (24)' : 'Consonants (24)' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setGroupFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      groupFilter === f.id
                        ? 'bg-ink text-paper'
                        : 'bg-paper border border-rule text-muted hover:text-ink'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 text-[11px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {isTr ? 'Ötümlü' : 'Voiced'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full border border-muted/70" />
                  {isTr ? 'Ötümsüz' : 'Voiceless'}
                </span>
              </div>
            </div>

            {groupFilter !== 'consonants' && (
              <>
                {renderGroupGrid(
                  isTr ? 'Tekli Ünlüler (Monophthongs · 12)' : 'Monophthongs (Pure Vowels · 12)',
                  isTr ? 'Sese dokun ve dinle' : 'Tap any sound to hear',
                  monophthongs,
                  'monophthong'
                )}
                {renderGroupGrid(
                  isTr ? 'Kaymalı Ünlüler (Diphthongs · 8)' : 'Diphthongs (Gliding Vowels · 8)',
                  isTr ? 'İki ünlü arası yumuşak geçiş' : 'Smooth vowel-to-vowel glides',
                  diphthongs,
                  'diphthong'
                )}
              </>
            )}

            {groupFilter !== 'vowels' &&
              renderGroupGrid(
                isTr ? 'Ünsüzler (Consonants · 24)' : 'Consonants (24)',
                isTr ? 'Nokta = ses teli titreşimi' : 'Filled dot = vocal cord vibration',
                consonants,
                'consonant'
              )}
          </div>

          {/* Right: Live Articulation Inspector */}
          <motion.div
            key={selectedPhoneme.id}
            initial={{ opacity: 0.3, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-rule-2">
              <div>
                <p className="text-xs font-semibold text-accent">
                  {isTr ? selectedPhoneme.tag.tr : selectedPhoneme.tag.en}
                </p>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="font-mono text-4xl font-extrabold text-ink">
                    /{selectedPhoneme.symbol}/
                  </span>
                  {selectedPhoneme.group === 'consonant' && (
                    <span className="text-xs text-muted">
                      · {selectedPhoneme.voiced ? (isTr ? 'Ötümlü' : 'Voiced') : isTr ? 'Ötümsüz' : 'Voiceless'}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    playAudio(`insp-${selectedPhoneme.id}`, selectedPhoneme.examples[0].word, 0.9)
                  }
                  className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold min-h-[38px]"
                >
                  {speakingKey === `insp-${selectedPhoneme.id}` ? (
                    <AudioWaveBars active />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>1.0×</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playAudio(`insp-slow-${selectedPhoneme.id}`, selectedPhoneme.examples[0].word, 0.65)
                  }
                  className="rounded-xl border border-rule bg-paper px-3 py-2 font-mono text-xs font-semibold text-ink hover:border-accent/60 min-h-[38px]"
                >
                  0.7×
                </button>
              </div>
            </div>

            {/* Mouth & Tongue Tip */}
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-ink">
                {isTr ? 'Ağız ve Dil Konumu' : 'Mouth & Tongue Placement'}
              </p>
              <p className="text-sm text-ink-2 leading-relaxed">
                {isTr ? selectedPhoneme.tip.tr : selectedPhoneme.tip.en}
              </p>
            </div>

            {/* Common Spellings */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-muted">
                {isTr ? 'Yaygın Yazımlar:' : 'Common Spellings:'}
              </span>
              {selectedPhoneme.spellings.map((sp) => (
                <span
                  key={sp}
                  className="font-mono font-bold text-ink bg-paper border border-rule rounded-lg px-2 py-0.5"
                >
                  {sp}
                </span>
              ))}
            </div>

            {/* 3 Clickable Example Words */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-ink">
                {isTr ? 'Örnek Kelimeler (Dinlemek için dokun)' : 'Example Words (Tap to hear)'}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {selectedPhoneme.examples.map((ex) => {
                  const key = `ex-${selectedPhoneme.id}-${ex.word}`;
                  return (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => playAudio(key, ex.word, 0.88)}
                      className="rounded-xl border border-rule bg-paper hover:border-accent/60 px-2.5 py-2.5 text-left transition-colors space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-bold text-ink truncate">{ex.word}</span>
                        <Volume2 className="w-3.5 h-3.5 text-accent shrink-0" />
                      </div>
                      <p className="font-mono text-[11px] text-muted truncate">{ex.ipa}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Practice Sentence */}
            <div className="rounded-xl border border-rule bg-paper p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-accent">
                  {isTr ? 'Pratik Cümlesi' : 'Practice Sentence'}
                </p>
                <p className="text-sm text-ink italic mt-0.5">“{selectedPhoneme.sampleSentence}”</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  playAudio(`sent-${selectedPhoneme.id}`, selectedPhoneme.sampleSentence, 0.88)
                }
                aria-label="Play practice sentence"
                className="w-10 h-10 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center shrink-0 hover:opacity-90"
              >
                {speakingKey === `sent-${selectedPhoneme.id}` ? (
                  <AudioWaveBars active />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── MODE 2: CONNECTED SPEECH LAB ──────────────────────────────────────── */}
      {mode === 'connected' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: isTr ? 'Tümü (16)' : 'All (16)' },
                { id: 'reduction', label: isTr ? 'Kısaltmalar (gonna/wanna)' : 'Reductions' },
                { id: 'linking', label: isTr ? 'Bağlama (Linking)' : 'Linking' },
                { id: 'assimilation', label: isTr ? 'Benzeşme (didja/Flap T)' : 'Assimilation' },
                { id: 'elision', label: isTr ? 'Ses Düşmesi' : 'Elision' },
                { id: 'weak-form', label: isTr ? 'Zayıf Biçimler' : 'Weak Forms' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCsFilter(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors min-h-[34px] ${
                  csFilter === cat.id
                    ? 'bg-accent text-accent-ink border-transparent'
                    : 'bg-paper-2 border-rule text-ink-2 hover:border-accent/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredConnected.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {isTr ? item.title.tr : item.title.en}
                    </h3>
                    <span className="font-mono text-[11px] text-accent shrink-0">{item.ipa}</span>
                  </div>

                  {/* Written -> Spoken Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="rounded-xl border border-rule/80 bg-paper/80 p-3">
                      <p className="text-[11px] font-semibold text-muted">
                        {isTr ? 'Yazılı İngilizce' : 'Written Form'}
                      </p>
                      <p className="text-sm text-ink-2 mt-1">{item.written}</p>
                    </div>
                    <div className="rounded-xl border border-accent/35 bg-accent-soft/45 p-3">
                      <p className="text-[11px] font-semibold text-accent">
                        {isTr ? 'Doğal Hızlı Konuşma' : 'Natural Spoken Flow'}
                      </p>
                      <p className="text-sm font-bold text-ink mt-1">{item.spoken}</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    {isTr ? item.explanation.tr : item.explanation.en}
                  </p>
                </div>

                <div className="pt-3 border-t border-rule-2 space-y-2.5">
                  <div>
                    <p className="text-xs text-ink font-medium">“{item.sentence}”</p>
                    <p className="text-[11px] font-mono text-muted mt-0.5">→ {item.spokenHint}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playAudio(`cs-nat-${item.id}`, item.sentence, 1.0)}
                      className="btn-meadow inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold min-h-[36px]"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isTr ? 'Doğal Hız' : 'Natural'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => playAudio(`cs-slow-${item.id}`, item.sentence, 0.72)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-accent/50 min-h-[36px]"
                    >
                      <span className="font-mono text-accent">0.7×</span>
                      <span>{isTr ? 'Yavaş' : 'Slow'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ── MODE 3: TONGUE TWISTERS SPEED STUDIO ──────────────────────────────── */}
      {mode === 'twisters' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: isTr ? 'Tüm Seviyeler' : 'All Levels' },
                  { id: 'beginner', label: 'A2' },
                  { id: 'intermediate', label: 'B1–B2' },
                  { id: 'advanced', label: 'C1–C2' },
                ] as const
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setTtLevel(lvl.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors min-h-[34px] ${
                    ttLevel === lvl.id
                      ? 'bg-accent text-accent-ink border-transparent'
                      : 'bg-paper-2 border-rule text-ink-2 hover:border-accent/50'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted">
              {isTr
                ? 'Önce 0.7× yavaş dinle, sonra 1.15× hızda takılmadan tekrar et.'
                : 'Start at 0.7× clarity, then build speed up to 1.15× challenge.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTwisters.map((item) => {
              const reps = ttReps[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-rule bg-paper-2 surface-card p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-accent">
                        {item.cefr} · {item.targetSounds}
                      </span>
                      {reps > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-ok font-semibold">
                          <Flame className="w-3.5 h-3.5" />
                          {reps}×
                        </span>
                      )}
                    </div>
                    <p className="font-display text-lg font-bold text-ink leading-snug">
                      “{item.text}”
                    </p>
                    <p className="text-xs text-muted leading-relaxed">
                      {isTr ? item.tip.tr : item.tip.en}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-rule-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { rate: 0.7, label: '0.7×' },
                          { rate: 0.95, label: '0.95×' },
                          { rate: 1.15, label: '1.15×' },
                        ] as const
                      ).map((spd) => (
                        <button
                          key={spd.label}
                          type="button"
                          onClick={() => playAudio(`tt-${item.id}-${spd.label}`, item.text, spd.rate)}
                          className="inline-flex items-center gap-1 rounded-xl border border-rule bg-paper px-3 py-1.5 font-mono text-xs font-semibold text-ink hover:border-accent/60 min-h-[36px]"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-accent" />
                          <span>{spd.label}</span>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCompleteTwisterRep(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-accent-soft text-accent-soft-ink px-3 py-1.5 text-xs font-bold hover:opacity-90 min-h-[36px]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{isTr ? 'Söyledim (+5 XP)' : 'Spoke It (+5 XP)'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ── MODE 4: IPA EAR QUIZ ──────────────────────────────────────────────── */}
      {mode === 'quiz' && (
        <div className="max-w-2xl mx-auto rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Ear className="w-4 h-4 text-accent" />
              <h3 className="font-display text-base font-bold text-ink">
                {isTr ? 'IPA Kulak Tanıma Testi' : 'IPA Sound Spotter Quiz'}
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-muted tabular-nums">
              {quizScore.right}/{quizScore.total} {isTr ? 'doğru' : 'correct'}
            </span>
          </div>

          <div className="rounded-2xl border border-rule bg-paper p-5 text-center space-y-3">
            <p className="text-xs text-muted">
              {isTr
                ? 'Kelimeyi dinle ve içinde geçen doğru IPA ses sembolünü seç.'
                : 'Listen to the spoken word and pick the matching IPA phoneme it contains.'}
            </p>
            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => playAudio('quiz-word', quizItem.word, 0.88)}
                className="btn-meadow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold min-h-[44px]"
              >
                {speakingKey === 'quiz-word' ? <AudioWaveBars active /> : <Volume2 className="w-4 h-4" />}
                <span>{isTr ? 'Kelimeyi Dinle' : 'Hear Word'}</span>
              </button>
              <button
                type="button"
                onClick={() => playAudio('quiz-word-slow', quizItem.word, 0.65)}
                className="rounded-xl border border-rule bg-paper-2 px-3.5 py-2.5 font-mono text-xs font-semibold text-ink min-h-[44px]"
              >
                0.7×
              </button>
              <button
                type="button"
                onClick={() => setQuizRevealWord((v) => !v)}
                className="rounded-xl border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-muted hover:text-ink min-h-[44px]"
              >
                {quizRevealWord
                  ? isTr
                    ? 'Yazımı Gizle'
                    : 'Hide Word'
                  : isTr
                    ? 'Yazımı Göster'
                    : 'Show Word'}
              </button>
            </div>
            {quizRevealWord && (
              <p className="font-display text-xl font-bold text-ink pt-1">
                {quizItem.word}{' '}
                {quizPickedId !== null && (
                  <span className="font-mono text-sm text-accent font-normal">{quizItem.wordIpa}</span>
                )}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quizItem.options.map((opt) => {
              const isSelected = quizPickedId === opt.id;
              const isCorrect = opt.id === quizItem.target.id;
              let btnClass = 'border-rule bg-paper text-ink hover:border-accent/60';
              if (quizPickedId !== null) {
                if (isCorrect) btnClass = 'border-ok bg-ok-soft text-ok';
                else if (isSelected) btnClass = 'border-err bg-err-soft text-err';
                else btnClass = 'border-rule bg-paper text-muted opacity-55';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={quizPickedId !== null}
                  onClick={() => handlePickQuiz(opt.id)}
                  className={`rounded-2xl border p-4 text-center transition-colors space-y-1 min-h-[82px] ${btnClass}`}
                >
                  <span className="font-mono text-2xl font-extrabold block">/{opt.symbol}/</span>
                  <span className="text-[11px] opacity-80 block truncate">
                    {isTr ? opt.tag.tr : opt.tag.en}
                  </span>
                </button>
              );
            })}
          </div>

          {quizPickedId !== null && (
            <div className="rounded-xl border border-rule bg-paper p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                {quizPickedId === quizItem.target.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-ok" />
                    <span className="text-ok">
                      {isTr ? 'Doğru! (+5 XP)' : 'Correct! (+5 XP)'}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-err" />
                    <span className="text-err">
                      {isTr
                        ? `Doğru ses: /${quizItem.target.symbol}/`
                        : `Correct sound: /${quizItem.target.symbol}/`}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-ink-2 leading-relaxed">
                {isTr ? quizItem.target.tip.tr : quizItem.target.tip.en}
              </p>
              <button
                type="button"
                onClick={handleNextQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-ink text-paper px-4 py-2 text-xs font-semibold hover:opacity-90 min-h-[40px]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isTr ? 'Sonraki Ses' : 'Next Sound'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
