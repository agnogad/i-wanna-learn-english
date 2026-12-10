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
  Search,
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
  AnimatedProgressFill,
  AudioWaveBars,
  CelebrationBurst,
  EASE_OUT_EXPO,
  NATIVE_SHEET_EASE,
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
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [selectedTerm, setSelectedTerm] = useState<ReadingGlossaryTerm | null>(null);
  const [speakingTerm, setSpeakingTerm] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [karaokeSpeed, setKaraokeSpeed] = useState<number>(0.95);
  const [lookupWord, setLookupWord] = useState<ActiveWordLookup | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const karaokePlayingRef = useRef<boolean>(false);

  const topics = useMemo(() => {
    const set = new Set(passages.map((p) => p.topic));
    return Array.from(set).sort();
  }, [passages]);

  const filteredPassages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return passages.filter((p) => {
      if (topicFilter !== 'all' && p.topic !== topicFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.topic.toLowerCase().includes(q) ||
        p.cefr.toLowerCase().includes(q)
      );
    });
  }, [passages, searchQuery, topicFilter]);

  const completedInLevel = useMemo(
    () => passages.filter((p) => data.completedReadings.includes(p.id)).length,
    [passages, data.completedReadings]
  );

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
      setSearchQuery('');
      setTopicFilter('all');
      setSelectedTerm(null);
      setSpeakingTerm(null);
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
  const answeredCount = activePassage.questions.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = answeredCount === activePassage.questions.length;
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
    <div className="space-y-5">
      {/* Compact Browse & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('reading.searchPlaceholder')}
              aria-label={t('reading.searchPlaceholder')}
              className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3 py-2 text-xs text-ink placeholder:text-muted min-h-[40px]"
            />
          </div>

          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label={t('reading.allTopics')}
            className="rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink min-h-[40px]"
          >
            <option value="all">{t('reading.allTopics')} ({passages.length})</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>

          {(searchQuery || topicFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setTopicFilter('all');
              }}
              className="text-xs font-semibold text-accent hover:underline px-1.5 min-h-[36px]"
            >
              {t('ref.resetFilters')}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:block w-20 h-1.5 rounded-full bg-paper-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${Math.round((completedInLevel / Math.max(1, passages.length)) * 100)}%` }}
            />
          </div>
          <span className="font-mono text-xs text-muted tabular-nums">
            {completedInLevel}/{passages.length} {t('common.completed')}
          </span>
        </div>
      </div>

      {/* Article Selector Rail (clean horizontal scroll rail instead of giant card wall) */}
      {filteredPassages.length === 0 ? (
        <div className="rounded-2xl border border-rule bg-paper-2 p-5 text-center space-y-2">
          <p className="text-xs font-semibold text-ink">{t('ref.noMatches')}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setTopicFilter('all');
            }}
            className="text-xs font-bold text-accent hover:underline"
          >
            {t('ref.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
          {filteredPassages.map((p, idx) => {
            const active = p.id === activePassage.id;
            const done = data.completedReadings.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPassage(p.id)}
                className={`shrink-0 w-[238px] sm:w-[252px] snap-start rounded-2xl border p-4 text-left transition-[border-color,background-color,transform] duration-150 surface-interactive ${
                  active
                    ? 'border-accent bg-accent-soft/45'
                    : 'border-rule bg-paper-2 hover:border-accent/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted tabular-nums">
                  <span>
                    {String(idx + 1).padStart(2, '0')} · {p.cefr} · {p.readTimeMin} min
                  </span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-ok shrink-0" />}
                </div>
                <p className={`mt-1.5 text-sm font-bold line-clamp-2 leading-snug ${active ? 'text-accent-soft-ink' : 'text-ink'}`}>
                  {p.title}
                </p>
                <p className="mt-1 text-xs text-muted truncate">{p.topic}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Editorial Reading Workbench */}
      <motion.div
        key={activePassage.id}
        initial={{ opacity: 0.01, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: NATIVE_SHEET_EASE }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Graded Article + Clickable Glossary */}
        <article className="lg:col-span-7 rounded-2xl border border-rule bg-paper-2 surface-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-rule">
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
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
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
                <div className="inline-flex items-center gap-1 rounded-xl border border-rule bg-paper px-1.5 py-1">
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

              <div className="inline-flex items-center gap-0.5 rounded-xl border border-rule bg-paper p-0.5">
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
                    className={`rounded-lg px-2 py-1 text-[11px] font-mono font-semibold tabular-nums transition-colors ${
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
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rule bg-paper px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleReadingTimer}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[34px] ${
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
                  className="inline-flex items-center justify-center rounded-lg p-1.5 text-muted hover:text-ink transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div
              className="inline-flex items-center gap-0.5 rounded-xl border border-rule bg-paper-2 p-0.5"
              role="group"
              aria-label="Reading text size"
            >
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
                  className={`rounded-lg px-2.5 py-1 text-xs font-mono transition-colors min-h-[30px] ${
                    fontSize === sz.id
                      ? 'bg-accent text-accent-ink font-semibold'
                      : 'text-muted hover:text-ink'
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
                ? 'text-sm sm:text-[15.5px] leading-[1.8]'
                : fontSize === 'lg'
                  ? 'text-base sm:text-[18.5px] leading-[1.86]'
                  : 'text-[15.5px] sm:text-[16.5px] leading-[1.82]'
            } max-w-[65ch]`}
          >
            {paragraphSentences.paragraphs.map((sentences, pIdx) => (
              <p
                key={pIdx}
                className={
                  pIdx === 0
                    ? 'first-letter:font-display first-letter:text-[54px] first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.8] first-letter:text-ink'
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

          {/* Inline Editorial Glossary Inspector */}
          <div className="pt-5 border-t border-rule space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink tabular-nums">
                {t('reading.glossary')} · {activePassage.glossary.length}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activePassage.glossary.map((item) => (
                  <button
                    key={item.term}
                    type="button"
                    onClick={() => setSelectedTerm(item)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      selectedTerm?.term === item.term
                        ? 'border-accent bg-accent-soft text-accent-soft-ink'
                        : 'border-rule bg-paper text-ink-2 hover:border-accent/50'
                    }`}
                  >
                    {item.term}
                  </button>
                ))}
              </div>
            </div>

            {selectedTerm ? (
              <div className="rounded-xl border border-rule/80 bg-paper/80 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-display text-lg font-semibold text-ink">{selectedTerm.term}</span>
                    <span className="font-mono text-xs text-muted">{selectedTerm.ipa}</span>
                    <span className="text-xs text-muted italic">{selectedTerm.pos}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSpeakingTerm(selectedTerm.term);
                        speakText(`${selectedTerm.term}. ${selectedTerm.example}`, {
                          onEnd: () => setSpeakingTerm(null),
                          onError: () => setSpeakingTerm(null),
                        });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-paper-2 px-3 py-1.5 text-xs font-semibold text-ink hover:border-accent/50 min-h-[36px]"
                    >
                      {speakingTerm === selectedTerm.term ? (
                        <AudioWaveBars active className="text-accent" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-accent" />
                      )}
                      <span>{t('common.hear')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveTermToVocab(selectedTerm)}
                      className="inline-flex items-center gap-1 rounded-lg border border-ink bg-ink px-2.5 py-1.5 text-xs font-semibold text-paper hover:opacity-90 min-h-[36px]"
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
              <p className="text-xs text-muted">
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
        <section className="lg:col-span-5 lg:sticky lg:top-20 relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
          <div className="pb-3 border-b border-rule space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-ink">{t('reading.comprehension')}</h3>
                <p className="text-xs text-muted mt-0.5 tabular-nums">
                  {submitted
                    ? `${correctCount}/${activePassage.questions.length} ${t('common.correct')}`
                    : t('reading.answeredCount', {
                        done: answeredCount,
                        total: activePassage.questions.length,
                      })}
                </p>
              </div>
              {submitted && (
                <span className="font-mono text-sm font-bold text-accent tabular-nums">
                  {Math.round((correctCount / Math.max(1, activePassage.questions.length)) * 100)}%
                </span>
              )}
            </div>
            <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
              <AnimatedProgressFill
                percent={Math.round((answeredCount / Math.max(1, activePassage.questions.length)) * 100)}
                className={submitted ? 'bg-ok' : 'bg-accent'}
              />
            </div>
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
                      let style = 'border-rule bg-paper text-ink-2 hover:border-accent/55';
                      if (submitted) {
                        if (oIdx === q.answerIndex) {
                          style = 'border-ok bg-ok-soft text-ok-ink font-semibold animate-pop-success';
                        } else if (isChosen) {
                          style = 'border-err bg-err-soft text-err-ink animate-shake-gentle';
                        } else {
                          style = 'border-rule bg-paper opacity-55 text-muted';
                        }
                      } else if (isChosen) {
                        style = 'border-accent bg-accent-soft text-accent-soft-ink font-semibold';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`w-full rounded-xl border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2.5 ${style}`}
                        >
                          <span className="flex items-center gap-2.5 leading-snug">
                            <span
                              className={`inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-[11px] font-bold shrink-0 ${
                                !submitted && isChosen
                                  ? 'bg-accent text-accent-ink'
                                  : 'bg-paper-2 border border-rule text-muted'
                              }`}
                            >
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span>{opt}</span>
                          </span>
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
              className="btn-meadow w-full rounded-xl px-4 py-2.5 text-sm font-bold min-h-[44px]"
            >
              {t('reading.submitAnswers')}
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative overflow-hidden rounded-xl border border-rule bg-paper p-4 space-y-3"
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
                  className="rounded-xl border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[40px]"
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
                    className="btn-meadow rounded-xl px-4 py-2 text-xs font-bold min-h-[40px]"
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
