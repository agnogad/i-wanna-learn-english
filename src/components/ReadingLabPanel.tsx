import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level, ReadingGlossaryTerm, ReadingPassage } from '../types';
import { READING_PASSAGES } from '../data/readingPassages';
import { speakText, stopSpeaking } from '../utils/speech';
import { useI18n } from '../i18n';
import { motion } from 'motion/react';
import {
  AudioWaveBars,
  CelebrationBurst,
  EASE_OUT_EXPO,
  NATIVE_SHEET_EASE,
  SNAPPY_SPRING,
} from './MotionPrimitives';
import { InteractiveText } from './InteractiveText';
import { WordLookupModal, type ActiveWordLookup } from './WordLookupModal';

function splitIntoSentences(paragraph: string): string[] {
  const matches = paragraph.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  return (matches ?? [paragraph]).map((s) => s.trim()).filter(Boolean);
}

interface ReadingLabPanelProps {
  store: AppStore;
  level: Level;
}

export const ReadingLabPanel: React.FC<ReadingLabPanelProps> = ({ store, level }) => {
  const { data, recordReadingComplete, addCustomVocab } = store;
  const { t, levelLabel } = useI18n();

  const passages = useMemo(
    () => READING_PASSAGES.filter((p) => p.level === level),
    [level]
  );

  const [selectedId, setSelectedId] = useState<string>(passages[0]?.id ?? '');
  const [selectedTerm, setSelectedTerm] = useState<ReadingGlossaryTerm | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [karaokeSpeed, setKaraokeSpeed] = useState<number>(0.95);
  const [lookupWord, setLookupWord] = useState<ActiveWordLookup | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const karaokePlayingRef = useRef<boolean>(false);

  // Reading Speed (WPM) Timer & Typography Size Controls
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [measuredWpm, setMeasuredWpm] = useState<number | null>(null);

  const stopKaraoke = () => {
    karaokePlayingRef.current = false;
    stopSpeaking();
    setIsSpeaking(false);
  };

  useEffect(() => {
    if (passages.length > 0 && !passages.some((p) => p.id === selectedId)) {
      setSelectedId(passages[0].id);
      setSelectedTerm(null);
      setAnswers({});
      setSubmitted(false);
      setTimerRunning(false);
      setElapsedSec(0);
      setMeasuredWpm(null);
      stopKaraoke();
      setActiveSentenceIdx(null);
    }
  }, [passages, selectedId]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    return () => {
      karaokePlayingRef.current = false;
      stopSpeaking();
    };
  }, []);

  const activePassage: ReadingPassage | undefined =
    passages.find((p) => p.id === selectedId) ?? passages[0];

  // Flatten paragraphs into indexed sentences for Karaoke read-along highlight
  const paragraphSentences = useMemo(() => {
    if (!activePassage) return { paragraphs: [] as { idx: number; text: string }[][], flat: [] as string[] };
    const flat: string[] = [];
    const paragraphs = activePassage.paragraphs.map((para) =>
      splitIntoSentences(para).map((text) => {
        const idx = flat.length;
        flat.push(text);
        return { idx, text };
      })
    );
    return { paragraphs, flat };
  }, [activePassage]);

  const wordCount = useMemo(() => {
    if (!activePassage) return 0;
    return activePassage.paragraphs
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }, [activePassage]);

  if (!activePassage) return null;

  const isCompleted = data.completedReadings.includes(activePassage.id);
  const allAnswered = activePassage.questions.every((q) => answers[q.id] !== undefined);
  const correctCount = activePassage.questions.filter(
    (q) => answers[q.id] === q.answerIndex
  ).length;

  const formattedTimer = `${String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:${String(
    elapsedSec % 60
  ).padStart(2, '0')}`;

  const wpmPaceLabel =
    measuredWpm === null
      ? null
      : measuredWpm < 140
        ? 'Careful study pace'
        : measuredWpm <= 215
          ? 'Steady fluent pace'
          : 'Natural native pace';

  const handleToggleReadingTimer = () => {
    if (timerRunning) {
      setTimerRunning(false);
      const mins = Math.max(elapsedSec, 5) / 60;
      setMeasuredWpm(Math.round(wordCount / mins));
    } else {
      setMeasuredWpm(null);
      setElapsedSec(0);
      setTimerRunning(true);
    }
  };

  const handleSelectPassage = (id: string) => {
    stopKaraoke();
    setActiveSentenceIdx(null);
    setSelectedId(id);
    setSelectedTerm(null);
    setAnswers({});
    setSubmitted(false);
    setTimerRunning(false);
    setElapsedSec(0);
    setMeasuredWpm(null);
  };

  const playSentenceAt = (idx: number, rateOverride?: number) => {
    const sentence = paragraphSentences.flat[idx];
    if (!sentence) {
      stopKaraoke();
      setActiveSentenceIdx(null);
      return;
    }
    karaokePlayingRef.current = true;
    setIsSpeaking(true);
    setActiveSentenceIdx(idx);
    speakText(sentence, {
      rate: rateOverride ?? karaokeSpeed,
      onEnd: () => {
        if (!karaokePlayingRef.current) return;
        const nextIdx = idx + 1;
        if (nextIdx < paragraphSentences.flat.length) {
          playSentenceAt(nextIdx, rateOverride);
        } else {
          karaokePlayingRef.current = false;
          setIsSpeaking(false);
          setActiveSentenceIdx(null);
        }
      },
      onError: () => {
        karaokePlayingRef.current = false;
        setIsSpeaking(false);
      },
    });
  };

  const handleToggleReadAloud = () => {
    if (isSpeaking) {
      stopKaraoke();
      return;
    }
    const startFrom = activeSentenceIdx !== null ? activeSentenceIdx : 0;
    playSentenceAt(startFrom);
  };

  const handleSaveTermToVocab = (term: ReadingGlossaryTerm) => {
    const exists = data.customVocab.some(
      (w) => w.word.toLowerCase() === term.term.toLowerCase()
    );
    if (!exists) {
      addCustomVocab({
        id: `custom-v-${Date.now()}`,
        word: term.term,
        pos: term.pos,
        ipa: term.ipa,
        definition: term.definition,
        example: term.example,
        level: activePassage.level,
        category: 'Reading Deck',
      });
    }
    setSavedNotice(
      exists
        ? `“${term.term}” is already in your personal word bank.`
        : `Saved “${term.term}” to your Vocabulary Bank.`
    );
    window.setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    recordReadingComplete(activePassage.id, correctCount, activePassage.questions.length);
  };

  // Render a single sentence with clickable glossary highlights AND tap-any-word offline dictionary
  const renderInteractiveSentence = (sentence: string, sentenceIdx: number) => {
    const terms = activePassage.glossary;
    const handleWordTap = (word: string, contextSentence: string) => {
      setLookupWord({
        word,
        contextSentence,
        level: activePassage.level,
      });
    };

    if (terms.length === 0) {
      return (
        <InteractiveText
          text={sentence}
          customVocab={data.customVocab}
          onSelectWord={handleWordTap}
        />
      );
    }

    const escaped = terms
      .map((term) => term.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .sort((a, b) => b.length - a.length);
    const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
    const parts = sentence.split(regex);

    return parts.map((segment, sIdx) => {
      const match = terms.find((term) => term.term.toLowerCase() === segment.toLowerCase());
      if (!match) {
        return (
          <InteractiveText
            key={`s${sentenceIdx}-t${sIdx}`}
            text={segment}
            customVocab={data.customVocab}
            onSelectWord={(word) => handleWordTap(word, sentence)}
          />
        );
      }
      const active = selectedTerm?.term === match.term;
      return (
        <button
          key={`s${sentenceIdx}-g${sIdx}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedTerm(match);
          }}
          className={`inline font-semibold underline decoration-2 underline-offset-4 rounded px-0.5 transition-colors ${
            active
              ? 'bg-accent-soft text-accent-soft-ink decoration-accent'
              : 'text-ink decoration-accent/55 hover:bg-accent-soft/60'
          }`}
        >
          {segment}
        </button>
      );
    });
  };

  return (
    <div className="space-y-6">
      {/* Article Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {passages.map((p, idx) => {
          const active = p.id === activePassage.id;
          const done = data.completedReadings.includes(p.id);
          return (
            <motion.button
              key={p.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={SNAPPY_SPRING}
              onClick={() => handleSelectPassage(p.id)}
              className={`no-press rounded-2xl border p-4 text-left transition-colors surface-card ${
                active
                  ? 'border-accent bg-accent-soft/65 ring-1 ring-accent/30'
                  : 'border-rule bg-paper-2 hover:border-accent/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted">
                <span>
                  {String(idx + 1).padStart(2, '0')} · {p.cefr} · {p.readTimeMin} min
                </span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />}
              </div>
              <p className="mt-1.5 text-sm font-bold text-ink line-clamp-2 leading-snug">
                {p.title}
              </p>
              <p className="mt-1 text-xs text-muted">{p.topic}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Main Editorial Reading Workbench */}
      <motion.div
        key={activePassage.id}
        initial={{ opacity: 0.01, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: NATIVE_SHEET_EASE }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Graded Article + Clickable Glossary */}
        <article className="lg:col-span-7 rounded-[24px] border border-rule border-t-2 border-t-accent bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 editorial-double-rule">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted tabular-nums">
                <span>{levelLabel(activePassage.level)}</span>
                <span>·</span>
                <span>{activePassage.cefr}</span>
                <span>·</span>
                <span>{activePassage.topic}</span>
                <span>·</span>
                <span>{wordCount} {t('common.words')}</span>
                {isCompleted && (
                  <span className="font-sans inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('common.completed')}</span>
                  </span>
                )}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                {activePassage.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleToggleReadAloud}
                className={`inline-flex items-center gap-2 rounded-[10px] border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
                  isSpeaking
                    ? 'border-accent bg-accent-soft text-accent-soft-ink'
                    : 'border-ink bg-ink text-paper hover:opacity-90'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <AudioWaveBars active className="text-accent" />
                    <Pause className="w-3.5 h-3.5" />
                    <span>{t('reading.karaokePause')}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{t('reading.karaokePlay')}</span>
                  </>
                )}
              </button>

              {activeSentenceIdx !== null && (
                <div className="inline-flex items-center gap-1 rounded-[10px] border border-rule bg-paper px-1.5 py-1">
                  <button
                    type="button"
                    disabled={activeSentenceIdx <= 0}
                    onClick={() => playSentenceAt(Math.max(0, activeSentenceIdx - 1))}
                    aria-label="Previous sentence"
                    className="p-1 text-ink disabled:opacity-35 hover:text-accent"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[11px] text-muted tabular-nums px-1">
                    {activeSentenceIdx + 1}/{paragraphSentences.flat.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeSentenceIdx >= paragraphSentences.flat.length - 1}
                    onClick={() =>
                      playSentenceAt(
                        Math.min(paragraphSentences.flat.length - 1, activeSentenceIdx + 1)
                      )
                    }
                    aria-label="Next sentence"
                    className="p-1 text-ink disabled:opacity-35 hover:text-accent"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <div className="inline-flex items-center gap-0.5 rounded-[10px] border border-rule bg-paper p-0.5">
                {[0.8, 0.95, 1.1].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => {
                      setKaraokeSpeed(spd);
                      if (isSpeaking && activeSentenceIdx !== null) {
                        playSentenceAt(activeSentenceIdx, spd);
                      }
                    }}
                    className={`rounded-md px-2 py-1 text-[11px] font-mono font-semibold tabular-nums transition-colors ${
                      karaokeSpeed === spd
                        ? 'bg-accent text-accent-ink'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {spd}×
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reading Speed (WPM) & Typography Comfort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-rule bg-paper px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleReadingTimer}
                className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[34px] ${
                  timerRunning
                    ? 'border-accent bg-accent-soft text-accent-soft-ink'
                    : 'border-rule bg-paper-2 text-ink hover:border-ink/40'
                }`}
              >
                <Timer className="w-3.5 h-3.5 text-accent" />
                <span>{timerRunning ? t('reading.stopTimer') : t('reading.startTimer')}</span>
              </button>

              {(timerRunning || elapsedSec > 0) && (
                <span className="font-mono text-xs text-ink tabular-nums">
                  {formattedTimer}
                </span>
              )}

              {measuredWpm !== null && (
                <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                  {measuredWpm} WPM · {wpmPaceLabel}
                </span>
              )}

              {!timerRunning && (elapsedSec > 0 || measuredWpm !== null) && (
                <button
                  type="button"
                  onClick={() => {
                    setElapsedSec(0);
                    setMeasuredWpm(null);
                  }}
                  aria-label="Reset reading timer"
                  className="inline-flex items-center justify-center rounded-md p-1 text-muted hover:text-ink"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1" role="group" aria-label="Reading text size">
              {(
                [
                  { id: 'sm', label: 'A−' },
                  { id: 'md', label: 'A' },
                  { id: 'lg', label: 'A+' },
                ] as const
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setFontSize(sz.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-mono transition-colors min-h-[30px] ${
                    fontSize === sz.id
                      ? 'border-ink bg-ink text-paper font-semibold'
                      : 'border-rule bg-paper-2 text-muted hover:text-ink'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>{t('reading.tapAnyWordHint')}</span>
          </p>

          {/* Article Body — Literary Journal Reading Measure + Karaoke Sentence Sync */}
          <div
            className={`space-y-5 text-ink-2 leading-[1.85] max-w-prose ${
              fontSize === 'sm'
                ? 'text-sm sm:text-[15px]'
                : fontSize === 'lg'
                  ? 'text-base sm:text-lg'
                  : 'text-[15px] sm:text-base'
            }`}
          >
            {paragraphSentences.paragraphs.map((sentences, pIdx) => (
              <p
                key={pIdx}
                className={
                  pIdx === 0
                    ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-ink'
                    : undefined
                }
              >
                {sentences.map((s) => {
                  const isCurrent = activeSentenceIdx === s.idx;
                  return (
                    <span
                      key={s.idx}
                      onDoubleClick={() => playSentenceAt(s.idx)}
                      className={`transition-colors duration-200 rounded-md ${
                        isCurrent
                          ? 'bg-accent-soft/85 text-ink ring-1 ring-accent/35 px-1 py-0.5'
                          : ''
                      }`}
                    >
                      {renderInteractiveSentence(s.text, s.idx)}{' '}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>

          {/* Inline Glossary Inspector */}
          <div className="rounded-[10px] border border-rule bg-paper p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {t('reading.glossary')} ({activePassage.glossary.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activePassage.glossary.map((item) => (
                  <button
                    key={item.term}
                    type="button"
                    onClick={() => setSelectedTerm(item)}
                    className={`rounded-md border px-2 py-1 text-xs font-semibold transition-colors ${
                      selectedTerm?.term === item.term
                        ? 'border-accent bg-accent-soft text-accent-soft-ink'
                        : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40'
                    }`}
                  >
                    {item.term}
                  </button>
                ))}
              </div>
            </div>

            {selectedTerm ? (
              <div className="pt-2 border-t border-rule space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-display text-lg font-semibold text-ink">{selectedTerm.term}</span>
                    <span className="font-mono text-xs text-muted">{selectedTerm.ipa}</span>
                    <span className="text-xs text-muted italic">{selectedTerm.pos}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakText(`${selectedTerm.term}. ${selectedTerm.example}`)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-2.5 py-1.5 text-xs font-semibold text-ink hover:border-ink/40"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-accent" />
                      <span>{t('common.hear')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveTermToVocab(selectedTerm)}
                      className="inline-flex items-center gap-1 rounded-lg border border-ink bg-ink px-2.5 py-1.5 text-xs font-semibold text-paper hover:opacity-90"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t('reading.saveToDeck')}</span>
                    </button>
                  </div>
                </div>
                <p className="text-sm text-ink">{selectedTerm.definition}</p>
                <p className="font-display text-sm text-muted italic">“{selectedTerm.example}”</p>
              </div>
            ) : (
              <p className="text-xs text-muted pt-1">
                {t('reading.tapGlossaryHint')}
              </p>
            )}

            {savedNotice && (
              <p className="text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-lg px-3 py-1.5">
                {savedNotice}
              </p>
            )}
          </div>
        </article>

        {/* Right: Comprehension & Inference Questions */}
        <section className="lg:col-span-5 rounded-[24px] border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
          <div className="pb-3 border-b border-ink flex items-baseline justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-ink">{t('reading.comprehension')}</h3>
              <p className="text-xs text-muted mt-0.5">
                {activePassage.questions.length} {t('common.questions')}
              </p>
            </div>
            {submitted && (
              <span className="font-mono text-sm font-semibold text-accent tabular-nums">
                {correctCount}/{activePassage.questions.length}
              </span>
            )}
          </div>

          <div className="space-y-5">
            {activePassage.questions.map((q, qIdx) => {
              const picked = answers[q.id];
              return (
                <div key={q.id} className="space-y-2.5">
                  <p className="text-sm font-semibold text-ink leading-snug">
                    <span className="font-mono text-xs text-muted mr-1.5">
                      {qIdx + 1}.
                    </span>
                    {q.prompt}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = picked === oIdx;
                      let style = 'border-rule bg-paper text-ink-2 hover:border-ink/40';
                      if (submitted) {
                        if (oIdx === q.answerIndex) {
                          style = 'border-ok bg-ok-soft text-ok-ink font-semibold animate-pop-success';
                        } else if (isChosen) {
                          style = 'border-err bg-err-soft text-err-ink animate-shake-gentle';
                        } else {
                          style = 'border-rule bg-paper opacity-55 text-muted';
                        }
                      } else if (isChosen) {
                        style = 'border-ink bg-ink text-paper font-semibold';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`w-full rounded-[9px] border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${style}`}
                        >
                          <span>{opt}</span>
                          {submitted && oIdx === q.answerIndex && (
                            <CheckCircle2 className="w-4 h-4 text-ok shrink-0" />
                          )}
                          {submitted && isChosen && oIdx !== q.answerIndex && (
                            <XCircle className="w-4 h-4 text-err shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs text-muted leading-relaxed pl-1">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmitQuiz}
              className="w-full rounded-[10px] border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 disabled:opacity-45 min-h-[44px]"
            >
              {t('reading.submitAnswers')}
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative overflow-hidden rounded-2xl border border-rule bg-paper p-4 space-y-3"
            >
              <CelebrationBurst active={correctCount >= Math.ceil(activePassage.questions.length * 0.7)} />
              <p className="relative z-10 text-sm font-bold text-ink">
                {t('common.score')}: {correctCount} / {activePassage.questions.length} (+{Math.max(12, correctCount * 6)} XP)
              </p>
              <div className="relative z-10 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="rounded-full border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink min-h-[40px]"
                >
                  {t('reading.retryQuestions')}
                </button>
                {passages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const curIdx = passages.findIndex((p) => p.id === activePassage.id);
                      const next = passages[(curIdx + 1) % passages.length];
                      handleSelectPassage(next.id);
                    }}
                    className="btn-meadow rounded-full px-4 py-2 text-xs font-bold min-h-[40px]"
                  >
                    {t('reading.nextArticle')}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </section>
      </motion.div>

      <WordLookupModal
        active={lookupWord}
        onClose={() => setLookupWord(null)}
        store={store}
      />
    </div>
  );
};
