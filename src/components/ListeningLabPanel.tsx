import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookmarkPlus,
  Captions,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Headphones,
  Play,
  RotateCcw,
  Search,
  Square,
  Volume2,
  WifiOff,
  XCircle,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level, ListeningVideoLesson } from '../types';
import { LISTENING_VIDEOS } from '../data/listeningVideos';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { speakText, stopSpeaking } from '../utils/speech';
import { useI18n } from '../i18n';
import { motion } from 'motion/react';
import {
  AudioWaveBars,
  CelebrationBurst,
  CollapsePanel,
  EASE_OUT_EXPO,
  NATIVE_SHEET_EASE,
  TAB_SPRING,
} from './MotionPrimitives';
import { InteractiveText } from './InteractiveText';
import { WordLookupModal, type ActiveWordLookup } from './WordLookupModal';

interface ListeningLabPanelProps {
  store: AppStore;
  level: Level;
  hideCompleted?: boolean;
  initialVideoId?: string;
}

function formatTimestamp(sec?: number): string {
  if (typeof sec !== 'number' || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ListeningLabPanel: React.FC<ListeningLabPanelProps> = ({
  store,
  level,
  hideCompleted = false,
  initialVideoId,
}) => {
  const { data, recordListeningResult, recordListeningAnswer, addCustomVocab } = store;
  const { t } = useI18n();
  const isOnline = useOnlineStatus();
  const stageTopRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialVideoId && LISTENING_VIDEOS.some((v) => v.id === initialVideoId)) {
      return initialVideoId;
    }
    return LISTENING_VIDEOS.find((v) => v.level === level)?.id ?? LISTENING_VIDEOS[0].id;
  });

  // Two-step guided workflow: Watch Video -> Answer Comprehension Quiz
  const [stage, setStage] = useState<'watch' | 'quiz'>('watch');
  const [captionsOn, setCaptionsOn] = useState<boolean>(false);
  const [startSec, setStartSec] = useState<number>(0);
  const [autoplay, setAutoplay] = useState<boolean>(false);
  const [showQuizPlayer, setShowQuizPlayer] = useState<boolean>(false);

  // Comprehension quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Offline audio summary & vocab save feedback
  const [isSpeakingSummary, setIsSpeakingSummary] = useState<boolean>(false);
  const [savedTerms, setSavedTerms] = useState<Record<string, boolean>>({});
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [lookupWord, setLookupWord] = useState<ActiveWordLookup | null>(null);

  const levelVideos = useMemo(
    () => LISTENING_VIDEOS.filter((v) => v.level === level),
    [level]
  );

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return levelVideos.filter((v) => {
      if (hideCompleted && data.listeningProgress[v.id]?.completed) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q) ||
        v.accent.toLowerCase().includes(q)
      );
    });
  }, [levelVideos, hideCompleted, data.listeningProgress, searchQuery]);

  // Sync deep-linked video from Quick Search
  useEffect(() => {
    if (initialVideoId && LISTENING_VIDEOS.some((v) => v.id === initialVideoId)) {
      setSelectedId(initialVideoId);
      setStage('watch');
      setAnswers({});
      setSubmitted(false);
      setStartSec(0);
      setAutoplay(false);
      setShowQuizPlayer(false);
    }
  }, [initialVideoId]);

  // Reset active video when switching level
  useEffect(() => {
    if (levelVideos.length > 0 && !levelVideos.some((v) => v.id === selectedId)) {
      const next = filteredVideos[0] ?? levelVideos[0];
      setSelectedId(next.id);
      setStage('watch');
      setAnswers({});
      setSubmitted(false);
      setStartSec(0);
      setAutoplay(false);
      setShowQuizPlayer(false);
      stopSpeaking();
      setIsSpeakingSummary(false);
    }
  }, [levelVideos, filteredVideos, selectedId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const activeVideo: ListeningVideoLesson | undefined =
    levelVideos.find((v) => v.id === selectedId) ?? filteredVideos[0] ?? levelVideos[0];

  if (!activeVideo) return null;

  const progress = data.listeningProgress[activeVideo.id];
  const levelCompletedCount = levelVideos.filter(
    (v) => data.listeningProgress[v.id]?.completed
  ).length;
  const activeIdx = levelVideos.findIndex((v) => v.id === activeVideo.id);
  const nextVideo = levelVideos[(activeIdx + 1) % levelVideos.length];

  const answeredCount = activeVideo.questions.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const allAnswered = answeredCount === activeVideo.questions.length;
  const correctCount = activeVideo.questions.filter(
    (q) => answers[q.id] === q.answerIndex
  ).length;
  const scorePct = Math.round(
    (correctCount / Math.max(1, activeVideo.questions.length)) * 100
  );

  const embedSrc = (() => {
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      cc_load_policy: captionsOn ? '1' : '0',
    });
    if (startSec > 0) params.set('start', String(startSec));
    if (autoplay) params.set('autoplay', '1');
    return `https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?${params.toString()}`;
  })();

  const handleSelectVideo = (id: string) => {
    stopSpeaking();
    setIsSpeakingSummary(false);
    setSelectedId(id);
    setStage('watch');
    setAnswers({});
    setSubmitted(false);
    setStartSec(0);
    setAutoplay(false);
    setShowQuizPlayer(false);
    stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleStartQuiz = () => {
    stopSpeaking();
    setIsSpeakingSummary(false);
    setStage('quiz');
    setShowQuizPlayer(false);
    stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRewatchAt = (sec: number) => {
    setStartSec(sec);
    setAutoplay(true);
    if (stage === 'quiz') {
      setShowQuizPlayer(true);
    }
    stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitQuiz = () => {
    if (!allAnswered || submitted) return;
    setSubmitted(true);
    for (const q of activeVideo.questions) {
      recordListeningAnswer(q.id, answers[q.id] === q.answerIndex);
    }
    recordListeningResult(activeVideo.id, correctCount, activeVideo.questions.length);
  };

  const handleRetryQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const handleToggleSummaryAudio = () => {
    if (isSpeakingSummary) {
      stopSpeaking();
      setIsSpeakingSummary(false);
      return;
    }
    setIsSpeakingSummary(true);
    const accentCode = activeVideo.accent === 'British (UK)' ? 'en-GB' : 'en-US';
    speakText(`${activeVideo.title}. ${activeVideo.summary}`, {
      accent: accentCode,
      rate: data.audioPrefs.rate,
      onEnd: () => setIsSpeakingSummary(false),
      onError: () => setIsSpeakingSummary(false),
    });
  };

  const handleSaveVocabTerm = (term: string, meaning: string, example: string) => {
    const key = `${activeVideo.id}-${term}`;
    if (savedTerms[key]) return;
    const slug = term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    addCustomVocab({
      id: `custom-listen-${activeVideo.id}-${slug}-${Date.now()}`,
      word: term,
      pos: term.includes(' ') ? 'phrase' : 'noun',
      ipa: '',
      definition: meaning,
      example,
      level: activeVideo.level,
      category: 'Video Listening',
    });
    setSavedTerms((prev) => ({ ...prev, [key]: true }));
  };

  const renderVideoPlayer = () => (
    <div className="space-y-2.5">
      {isOnline ? (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-rule">
          <iframe
            key={`${activeVideo.youtubeId}-${captionsOn ? 'cc' : 'nocc'}-${startSec}-${autoplay ? 'ap' : 'noap'}`}
            src={embedSrc}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-rule bg-paper p-6 sm:p-8 text-center space-y-3">
          <WifiOff className="w-7 h-7 text-muted mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-ink">{t('listen.offlineTitle')}</p>
            <p className="text-xs text-muted max-w-md mx-auto leading-relaxed">
              {t('listen.offlineDesc')}
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleSummaryAudio}
            className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-ink px-4 py-2 text-xs font-bold min-h-[40px]"
          >
            {isSpeakingSummary ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{t('listen.stopAudioSummary')}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>{t('listen.listenOfflineSummary')}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Player Utility Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCaptionsOn((v) => !v);
              setAutoplay(false);
            }}
            aria-pressed={captionsOn}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors min-h-[36px] ${
              captionsOn
                ? 'border-accent bg-accent-soft text-accent-soft-ink'
                : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
            }`}
          >
            <Captions className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{captionsOn ? t('listen.subtitlesOn') : t('listen.subtitlesOff')}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSummaryAudio}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors min-h-[36px] ${
              isSpeakingSummary
                ? 'border-accent bg-accent-soft text-accent-soft-ink'
                : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
            }`}
          >
            {isSpeakingSummary ? (
              <>
                <AudioWaveBars active className="text-accent" />
                <span>{t('listen.stopSummary')}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>{t('listen.audioBriefing')}</span>
              </>
            )}
          </button>
        </div>

        <a
          href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}${startSec > 0 ? `&t=${startSec}s` : ''}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-muted hover:text-ink transition-colors min-h-[36px] px-1"
        >
          <span>{t('listen.watchOnYoutube')}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      {/* Left Column: Curated Video Playlist (10 per level, 30 total) */}
      <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-3">
        <div className="space-y-2 px-0.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                {t('listen.library', { count: levelVideos.length })}
              </h2>
              <p className="text-xs text-muted tabular-nums">
                {t('listen.completedInTier', { done: levelCompletedCount, total: levelVideos.length })}
              </p>
            </div>
            <span className="font-mono text-[11px] text-muted tabular-nums">
              {t('listen.totalCount', { count: LISTENING_VIDEOS.length })}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${Math.round((levelCompletedCount / Math.max(1, levelVideos.length)) * 100)}%` }}
            />
          </div>
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('listen.filterPlaceholder')}
            aria-label={t('listen.filterPlaceholder')}
            className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3 py-2 text-xs text-ink placeholder:text-muted min-h-[40px]"
          />
        </div>

        {filteredVideos.length === 0 ? (
          <div className="rounded-2xl border border-rule bg-paper-2 p-5 text-center space-y-2">
            <p className="text-xs font-semibold text-ink">
              {hideCompleted ? t('listen.allDoneLevel') : t('listen.noFilterMatch')}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-accent hover:underline"
              >
                {t('common.clearSearch')}
              </button>
            )}
          </div>
        ) : (
          <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto lg:max-h-[760px] no-scrollbar snap-x snap-mandatory lg:snap-none -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 lg:pb-0 lg:pr-1">
            {filteredVideos.map((video, idx) => {
              const isSelected = video.id === activeVideo.id;
              const prog = data.listeningProgress[video.id];
              const thumbFailed = Boolean(failedThumbs[video.id]);

              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video.id)}
                  className={`group shrink-0 w-[256px] lg:w-full snap-start rounded-2xl border p-2.5 text-left transition-[border-color,background-color,transform] duration-150 surface-interactive flex gap-3 items-start ${
                    isSelected
                      ? 'border-accent bg-accent-soft/45'
                      : 'border-rule bg-paper-2 hover:border-accent/50'
                  }`}
                >
                  {/* Thumbnail with resilient offline fallback */}
                  <div
                    className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 bg-paper-3 border flex items-center justify-center ${
                      isSelected ? 'border-accent/60' : 'border-rule/60'
                    }`}
                  >
                    {!thumbFailed && isOnline ? (
                      <img
                        src={`https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`}
                        alt={video.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [video.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-paper-3 to-paper-2 text-muted">
                        <Play className="w-4 h-4 text-accent" aria-hidden="true" />
                        <span className="font-mono text-[10px] mt-0.5">{video.cefr}</span>
                      </div>
                    )}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1 left-1 w-5 h-5 rounded-md bg-accent text-accent-ink flex items-center justify-center shadow-xs"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                      </span>
                    )}
                    <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums leading-none">
                      {video.durationLabel}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-start justify-between gap-1.5">
                      <p
                        className={`text-xs font-bold leading-snug line-clamp-2 ${
                          isSelected ? 'text-accent-soft-ink' : 'text-ink'
                        }`}
                      >
                        {idx + 1}. {video.title}
                      </p>
                      {prog?.completed && (
                        <CheckCircle2
                          className="w-4 h-4 text-ok shrink-0 mt-0.5"
                          aria-label="Completed"
                        />
                      )}
                    </div>
                    <p className="text-[11px] text-muted truncate">{video.channel}</p>
                    <p className="text-[11px] font-mono text-muted tabular-nums">
                      {video.cefr} · {video.questions.length} {t('common.qs')}
                      {prog ? ` · ${t('common.best')} ${prog.bestScore}%` : ''}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </aside>

      {/* Right Column: Interactive Video Player & Comprehension Quiz Stage */}
      <div
        ref={stageTopRef}
        className="lg:col-span-8 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 md:p-7 space-y-6"
      >
        {/* Video Title & Two-Step Switcher */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-mono text-muted">
                {activeVideo.channel} · {activeVideo.cefr} · {activeVideo.accent} · {activeVideo.topic}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink leading-snug">
                {activeVideo.title}
              </h2>
            </div>

            {progress?.completed && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ok shrink-0 tabular-nums">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>{t('listen.passedBest', { pct: progress.bestScore })}</span>
              </span>
            )}
          </div>

          {/* Step 1 / Step 2 Switcher */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl border border-rule bg-paper">
            <button
              type="button"
              onClick={() => setStage('watch')}
              aria-pressed={stage === 'watch'}
              className={`no-press relative rounded-lg py-2 px-3 text-xs sm:text-sm font-bold transition-colors min-h-[42px] whitespace-nowrap ${
                stage === 'watch'
                  ? 'text-accent-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {stage === 'watch' && (
                <motion.span
                  layoutId="listening-stage-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                />
              )}
              <span className="relative z-10">{t('listen.stepWatch')}</span>
            </button>
            <button
              type="button"
              onClick={handleStartQuiz}
              aria-pressed={stage === 'quiz'}
              className={`no-press relative rounded-lg py-2 px-3 text-xs sm:text-sm font-bold transition-colors min-h-[42px] whitespace-nowrap ${
                stage === 'quiz'
                  ? 'text-accent-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {stage === 'quiz' && (
                <motion.span
                  layoutId="listening-stage-pill"
                  transition={TAB_SPRING}
                  className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                />
              )}
              <span className="relative z-10">
                {t('listen.stepQuiz', { count: activeVideo.questions.length })}
              </span>
            </button>
          </div>
        </div>

        <motion.div
          key={`${activeVideo.id}-${stage}`}
          initial={{ opacity: 0.01, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: NATIVE_SHEET_EASE }}
        >
        {/* STAGE 1: WATCH & PREPARE */}
        {stage === 'watch' && (
          <div className="space-y-6">
            {renderVideoPlayer()}

            {/* Summary & Listening Tip */}
            <div className="space-y-2">
              <div className="flex items-center justify-end">
                <span className="text-[11px] font-semibold text-accent">
                  {t('dict.tapAnyWord')}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-rule/80 bg-paper/80 p-4 space-y-1.5">
                  <h3 className="text-xs font-bold text-ink">{t('listen.whatCovers')}</h3>
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    <InteractiveText
                      text={activeVideo.summary}
                      customVocab={data.customVocab}
                      onSelectWord={(word, contextSentence) =>
                        setLookupWord({
                          word,
                          contextSentence,
                          level: activeVideo.level,
                          accent: activeVideo.accent === 'British (UK)' ? 'en-GB' : 'en-US',
                        })
                      }
                    />
                  </p>
                </div>
                <div className="rounded-xl border border-rule/80 bg-paper/80 p-4 space-y-1.5">
                  <h3 className="text-xs font-bold text-accent">{t('listen.focusTip')}</h3>
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    <InteractiveText
                      text={activeVideo.listeningTip}
                      customVocab={data.customVocab}
                      onSelectWord={(word, contextSentence) =>
                        setLookupWord({
                          word,
                          contextSentence,
                          level: activeVideo.level,
                          accent: activeVideo.accent === 'British (UK)' ? 'en-GB' : 'en-US',
                        })
                      }
                    />
                  </p>
                </div>
              </div>
            </div>

            {/* Key Vocabulary to Listen For */}
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">{t('listen.keyVocab')}</h3>
                <span className="text-xs text-muted">{t('listen.keyVocabSub')}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeVideo.keyVocab.map((item) => {
                  const saveKey = `${activeVideo.id}-${item.term}`;
                  const isSaved = Boolean(savedTerms[saveKey]);
                  return (
                    <div
                      key={item.term}
                      className="rounded-xl border border-rule/80 bg-paper/80 p-3.5 flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-ink">
                          <InteractiveText
                            text={item.term}
                            customVocab={data.customVocab}
                            onSelectWord={(word) =>
                              setLookupWord({
                                word,
                                contextSentence: item.example,
                                level: activeVideo.level,
                                accent: activeVideo.accent === 'British (UK)' ? 'en-GB' : 'en-US',
                              })
                            }
                          />
                        </p>
                        <p className="text-xs text-muted leading-relaxed">
                          <InteractiveText
                            text={item.meaning}
                            customVocab={data.customVocab}
                            onSelectWord={(word) =>
                              setLookupWord({
                                word,
                                contextSentence: item.example,
                                level: activeVideo.level,
                                accent: activeVideo.accent === 'British (UK)' ? 'en-GB' : 'en-US',
                              })
                            }
                          />
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-rule-2">
                        <button
                          type="button"
                          onClick={() =>
                            speakText(`${item.term}. ${item.example}`, {
                              accent:
                                activeVideo.accent === 'British (UK)' ? 'en-GB' : 'en-US',
                              rate: data.audioPrefs.rate,
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent min-h-[32px]"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          <span>{t('common.hear')}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isSaved}
                          onClick={() =>
                            handleSaveVocabTerm(item.term, item.meaning, item.example)
                          }
                          className={`inline-flex items-center gap-1 text-xs font-semibold min-h-[32px] transition-colors ${
                            isSaved ? 'text-ok' : 'text-muted hover:text-ink'
                          }`}
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t('common.saved')}</span>
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t('common.save')}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Primary CTA to move from watching to answering comprehension questions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-rule">
              <p className="text-xs text-muted">
                {t('listen.readyForQuiz', { count: activeVideo.questions.length })}
              </p>
              <button
                type="button"
                onClick={handleStartQuiz}
                className="btn-meadow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold min-h-[46px] shrink-0"
              >
                <span>{t('listen.startQuiz')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: VIDEO COMPREHENSION QUIZ */}
        {stage === 'quiz' && (
          <div className="space-y-6">
            {/* Collapsible Rewatch Video Drawer */}
            <div className="rounded-2xl border border-rule bg-paper overflow-hidden">
              <button
                type="button"
                onClick={() => setShowQuizPlayer((v) => !v)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs font-bold text-ink hover:bg-paper-2/60 transition-colors min-h-[44px]"
              >
                <span className="inline-flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>
                    {showQuizPlayer ? t('listen.hidePlayer') : t('listen.openPlayer')}
                  </span>
                </span>
                {showQuizPlayer ? (
                  <ChevronUp className="w-4 h-4 text-muted" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted" aria-hidden="true" />
                )}
              </button>
              <CollapsePanel open={showQuizPlayer}>
                <div className="p-4 pt-1 border-t border-rule">{renderVideoPlayer()}</div>
              </CollapsePanel>
            </div>

            {/* Questions List */}
            <div className="space-y-5">
              {activeVideo.questions.map((q, qIdx) => {
                const picked = answers[q.id];
                const isRight = submitted && picked === q.answerIndex;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-rule/80 bg-paper/80 p-4 sm:p-5 space-y-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm sm:text-base font-bold text-ink leading-snug">
                        <span className="font-mono text-xs text-muted mr-2">
                          Q{qIdx + 1}.
                        </span>
                        {q.prompt}
                      </p>

                      {typeof q.timestampSec === 'number' && isOnline && (
                        <button
                          type="button"
                          onClick={() => handleRewatchAt(q.timestampSec!)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rule bg-paper-2 px-2.5 py-1 text-[11px] font-mono font-semibold text-muted hover:text-accent hover:border-accent/50 transition-colors shrink-0 min-h-[30px]"
                          title={t('listen.jumpClipTitle')}
                        >
                          <Play className="w-3 h-3" aria-hidden="true" />
                          <span>{formatTimestamp(q.timestampSec)}</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = picked === optIdx;
                        let style =
                          'border-rule bg-paper-2 text-ink hover:border-accent/60';

                        if (!submitted && isSelected) {
                          style =
                            'border-accent bg-accent-soft text-accent-soft-ink font-semibold';
                        } else if (submitted) {
                          if (optIdx === q.answerIndex) {
                            style = 'border-ok bg-ok-soft text-ok-ink font-semibold animate-pop-success';
                          } else if (isSelected && optIdx !== q.answerIndex) {
                            style = 'border-err bg-err-soft text-err-ink animate-shake-gentle';
                          } else {
                            style = 'border-rule bg-paper-2 text-muted opacity-65';
                          }
                        }

                        return (
                          <button
                            key={`${q.id}-${optIdx}`}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`w-full rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors min-h-[46px] flex items-center justify-between gap-3 ${style}`}
                          >
                            <span className="flex items-center gap-2.5 leading-snug">
                              <span
                                className={`inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-[11px] font-bold shrink-0 ${
                                  !submitted && isSelected
                                    ? 'bg-accent text-accent-ink'
                                    : 'bg-paper border border-rule text-muted'
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span>{opt}</span>
                            </span>
                            {submitted && optIdx === q.answerIndex && (
                              <CheckCircle2
                                className="w-4 h-4 text-ok shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {submitted && isSelected && optIdx !== q.answerIndex && (
                              <XCircle
                                className="w-4 h-4 text-err shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="pt-2 border-t border-rule-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <p className="text-ink-2 leading-relaxed">
                          <strong className={isRight ? 'text-ok' : 'text-err'}>
                            {isRight ? `${t('common.correct')}:` : `${t('common.explanation')}:`}
                          </strong>{' '}
                          {q.explanation}
                        </p>
                        {!isRight && typeof q.timestampSec === 'number' && isOnline && (
                          <button
                            type="button"
                            onClick={() => handleRewatchAt(q.timestampSec!)}
                            className="inline-flex items-center gap-1 font-bold text-accent hover:underline shrink-0"
                          >
                            <Play className="w-3 h-3" aria-hidden="true" />
                            <span>{t('listen.rewatchClip', { time: formatTimestamp(q.timestampSec) })}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Submit / Result Bar */}
            {!submitted ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-rule">
                <span className="text-xs text-muted tabular-nums">
                  {t('listen.answeredProgress', {
                    done: answeredCount,
                    total: activeVideo.questions.length,
                  })}
                </span>
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmitQuiz}
                  className="btn-meadow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold min-h-[46px] disabled:opacity-45"
                >
                  <span>{t('listen.checkAnswers')}</span>
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="relative overflow-hidden rounded-xl border border-rule bg-paper p-5 space-y-4"
              >
                <CelebrationBurst active={scorePct >= 75} />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {scorePct >= 75 ? (
                      <CheckCircle2 className="w-6 h-6 text-ok shrink-0" aria-hidden="true" />
                    ) : (
                      <Headphones className="w-6 h-6 text-accent shrink-0" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-base font-bold text-ink tabular-nums">
                        {t('common.score')}: {correctCount} / {activeVideo.questions.length} ({scorePct}%)
                      </p>
                      <p className="text-xs text-muted">
                        {t('listen.xpLogged', { xp: Math.max(12, correctCount * 8) })} ·{' '}
                        {scorePct >= 75 ? t('listen.strongScore') : t('listen.reviewTip')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-bold text-ink hover:border-ink/40 min-h-[42px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('listen.retryQuiz')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('watch')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-bold text-ink hover:border-ink/40 min-h-[42px]"
                  >
                    <span>{t('listen.backToVideo')}</span>
                  </button>
                  {nextVideo && nextVideo.id !== activeVideo.id && (
                    <button
                      type="button"
                      onClick={() => handleSelectVideo(nextVideo.id)}
                      className="btn-meadow ml-auto inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs sm:text-sm font-bold min-h-[42px]"
                    >
                      <span>{t('listen.nextVideo')}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        )}
        </motion.div>
      </div>

      <WordLookupModal
        active={lookupWord}
        onClose={() => setLookupWord(null)}
        store={store}
      />
    </div>
  );
};
