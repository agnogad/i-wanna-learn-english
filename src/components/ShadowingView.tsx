import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Mic,
  Pause,
  Play,
  Plus,
  Repeat,
  Search,
  Square,
  Trash2,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { Level, ShadowingLesson } from '../types';
import { CURATED_SHADOWING, extractYouTubeId } from '../data/shadowing';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { speakText, stopSpeaking } from '../utils/speech';

interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<{
    isFinal?: boolean;
    0: { transcript: string };
  }>;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function normalizeSpokenToken(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9']/g, '');
}

interface ShadowingViewProps {
  store: AppStore;
  initialLevel?: Level | 'all';
  initialSessionId?: string;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ShadowingView: React.FC<ShadowingViewProps> = ({
  store,
  initialLevel = 'all',
  initialSessionId,
}) => {
  const {
    data,
    recordShadowingPractice,
    addCustomShadowing,
    removeCustomShadowing,
    addCustomVocab,
    logActivity,
  } = store;
  const isOnline = useOnlineStatus();

  const allSessions = useMemo(
    () => [...data.customShadowing, ...CURATED_SHADOWING],
    [data.customShadowing]
  );

  const [levelFilter, setLevelFilter] = useState<Level | 'all'>(initialLevel);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(
    initialSessionId ?? allSessions[0]?.id ?? 'shad-b1'
  );
  const [playerMode, setPlayerMode] = useState<'youtube' | 'offline'>(
    isOnline ? 'youtube' : 'offline'
  );

  // Offline voice studio & transcript settings (synced with global defaults)
  const [speed, setSpeed] = useState<number>(() => data.audioPrefs.rate || 0.9);
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>(() => data.audioPrefs.accent || 'en-US');
  const [pauseGapSec, setPauseGapSec] = useState<number>(3);
  const [loopActiveLine, setLoopActiveLine] = useState<boolean>(false);
  const [hideTranscript, setHideTranscript] = useState<boolean>(false);
  const [peekedLines, setPeekedLines] = useState<Record<string, boolean>>({});
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);
  const [practicedLines, setPracticedLines] = useState<Record<string, boolean>>({});
  const [sessionToast, setSessionToast] = useState<string | null>(null);

  // Live Speech-to-Text Pronunciation Check state
  const [isListeningCheck, setIsListeningCheck] = useState<boolean>(false);
  const [spokenTranscript, setSpokenTranscript] = useState<string>('');
  const [speechCheckError, setSpeechCheckError] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  // Local browser voice recorder state
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingSec, setRecordingSec] = useState<number>(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Custom YouTube form
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [customUrl, setCustomUrl] = useState<string>('');
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customLevel, setCustomLevel] = useState<Level>('intermediate');
  const [customScript, setCustomScript] = useState<string>('');
  const [customError, setCustomError] = useState<string | null>(null);

  const playSequenceRef = useRef<boolean>(false);
  const gapTimerRef = useRef<number | null>(null);

  // Sync deep-linked session from QuickSearchModal
  useEffect(() => {
    if (initialSessionId && allSessions.some((s) => s.id === initialSessionId)) {
      setSelectedId(initialSessionId);
      setActiveLineIdx(0);
      setPeekedLines({});
    }
  }, [initialSessionId, allSessions]);

  // Live recording timer
  useEffect(() => {
    if (!isRecording) return;
    const id = window.setInterval(() => {
      setRecordingSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allSessions.filter((s) => {
      if (levelFilter !== 'all' && s.level !== levelFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.speaker.toLowerCase().includes(q) ||
        s.topic.toLowerCase().includes(q)
      );
    });
  }, [allSessions, levelFilter, searchQuery]);

  const activeSession: ShadowingLesson = useMemo(() => {
    return (
      allSessions.find((s) => s.id === selectedId) ??
      filteredSessions[0] ??
      allSessions[0]
    );
  }, [allSessions, filteredSessions, selectedId]);

  const stopAutoPlay = () => {
    playSequenceRef.current = false;
    setIsPlayingAll(false);
    if (gapTimerRef.current !== null) {
      window.clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
    stopSpeaking();
  };

  useEffect(() => {
    return () => {
      stopAutoPlay();
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl);
      }
    };
  }, [recordedUrl]);

  useEffect(() => {
    if (!isOnline) {
      setPlayerMode('offline');
    }
  }, [isOnline]);

  const speakSingleLine = (idx: number, autoContinue = false) => {
    const line = activeSession.transcript[idx];
    if (!line) {
      stopAutoPlay();
      return;
    }

    setActiveLineIdx(idx);
    setPracticedLines((prev) => ({ ...prev, [line.id]: true }));

    speakText(line.text, {
      rate: speed,
      accent,
      onEnd: () => {
        if (!playSequenceRef.current && !autoContinue) {
          if (loopActiveLine) {
            gapTimerRef.current = window.setTimeout(() => {
              if (loopActiveLine) speakSingleLine(idx, false);
            }, pauseGapSec * 1000);
          }
          return;
        }
        if (playSequenceRef.current) {
          const nextIdx = loopActiveLine ? idx : idx + 1;
          if (nextIdx >= activeSession.transcript.length) {
            stopAutoPlay();
            return;
          }
          gapTimerRef.current = window.setTimeout(() => {
            if (playSequenceRef.current) {
              speakSingleLine(nextIdx, true);
            }
          }, pauseGapSec * 1000);
        }
      },
      onError: () => {
        stopAutoPlay();
      },
    });
  };

  const handleTogglePlayAll = () => {
    if (isPlayingAll) {
      stopAutoPlay();
      return;
    }
    playSequenceRef.current = true;
    setIsPlayingAll(true);
    speakSingleLine(activeLineIdx, true);
  };

  const handleStartRecording = async () => {
    setMicError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicError('Voice recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingSec(0);
      setIsRecording(true);
    } catch {
      setMicError('Microphone permission was denied or unavailable. Allow microphone access to compare your voice.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleToggleSpeechCheck = () => {
    setSpeechCheckError(null);
    if (isListeningCheck) {
      recognitionRef.current?.stop();
      setIsListeningCheck(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!RecognitionCtor) {
      setSpeechCheckError(
        'Live speech recognition is unavailable in this browser. Use the local voice recorder above to compare playback.'
      );
      return;
    }

    stopAutoPlay();
    setSpokenTranscript('');

    try {
      const rec = new RecognitionCtor();
      rec.lang = accent;
      rec.interimResults = true;
      rec.continuous = false;

      let latestText = '';
      rec.onresult = (event) => {
        const parts: string[] = [];
        for (let i = 0; i < event.results.length; i++) {
          parts.push(event.results[i][0].transcript);
        }
        latestText = parts.join(' ').trim();
        setSpokenTranscript(latestText);
      };

      rec.onerror = (event) => {
        setIsListeningCheck(false);
        if (event.error === 'not-allowed') {
          setSpeechCheckError('Microphone access was denied. Enable microphone permission to check pronunciation.');
        } else if (event.error !== 'no-speech') {
          setSpeechCheckError(`Speech check paused (${event.error}). Try speaking closer to the microphone.`);
        }
      };

      rec.onend = () => {
        setIsListeningCheck(false);
        const line = activeSession.transcript[activeLineIdx];
        if (line && latestText) {
          const expectedTokens = line.text.split(/\s+/).map(normalizeSpokenToken).filter(Boolean);
          const spokenSet = new Set(latestText.split(/\s+/).map(normalizeSpokenToken).filter(Boolean));
          const hits = expectedTokens.filter((t) => spokenSet.has(t)).length;
          const pct = expectedTokens.length > 0 ? Math.round((hits / expectedTokens.length) * 100) : 0;
          if (pct >= 75) {
            setPracticedLines((prev) => ({ ...prev, [line.id]: true }));
            logActivity({ xp: 6, minutes: 0.4, shadowingLines: 1 });
          }
        }
      };

      recognitionRef.current = rec;
      rec.start();
      setIsListeningCheck(true);
    } catch {
      setSpeechCheckError('Unable to start speech recognition in this browser tab.');
      setIsListeningCheck(false);
    }
  };

  // Clear spoken check when changing line or session
  useEffect(() => {
    setSpokenTranscript('');
    setSpeechCheckError(null);
  }, [activeLineIdx, selectedId]);

  // Keyboard shortcuts: R = replay active line, ArrowUp / ArrowDown = step transcript
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        stopAutoPlay();
        speakSingleLine(activeLineIdx, false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        stopAutoPlay();
        setActiveLineIdx((i) => Math.min(activeSession.transcript.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        stopAutoPlay();
        setActiveLineIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleCompleteSession = () => {
    const practicedCount = Math.max(
      1,
      activeSession.transcript.filter((l) => practicedLines[l.id]).length || activeSession.transcript.length
    );
    recordShadowingPractice(activeSession.id, practicedCount, true);
    setSessionToast(`Session logged (+${Math.max(4, practicedCount * 3)} XP). Great vocal workout!`);
    window.setTimeout(() => setSessionToast(null), 4000);
  };

  const handleAddCustomVideo = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomError(null);

    const videoId = extractYouTubeId(customUrl);
    if (!videoId) {
      setCustomError('Enter a valid YouTube URL (e.g., https://www.youtube.com/watch?v=...) or 11-character video ID.');
      return;
    }
    if (!customTitle.trim()) {
      setCustomError('Please give your custom shadowing session a short title.');
      return;
    }

    const rawLines = customScript
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);

    const transcript = (rawLines.length > 0
      ? rawLines
      : ['Paste or type lines from the talk to practice line-by-line shadowing offline.']
    ).map((text, idx) => ({
      id: `cust-${Date.now()}-${idx}`,
      startSec: idx * 8,
      endSec: (idx + 1) * 8,
      text,
    }));

    const newLesson: ShadowingLesson = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim(),
      speaker: 'Custom YouTube Session',
      level: customLevel,
      cefr: customLevel === 'beginner' ? 'A1–A2' : customLevel === 'intermediate' ? 'B1–B2' : 'C1–C2',
      topic: 'Custom',
      durationLabel: `${Math.max(1, Math.round(transcript.length * 0.5))} min`,
      youtubeId: videoId,
      description: 'Personal YouTube shadowing session stored locally in your browser.',
      keyPhrases: [],
      transcript,
      isCustom: true,
    };

    addCustomShadowing(newLesson);
    setSelectedId(newLesson.id);
    setActiveLineIdx(0);
    setShowAddForm(false);
    setCustomUrl('');
    setCustomTitle('');
    setCustomScript('');
  };

  const isCompleted = data.completedShadowing.includes(activeSession.id);
  const currentLine = activeSession.transcript[activeLineIdx];
  const currentLineHidden =
    hideTranscript && currentLine && !peekedLines[currentLine.id];

  const spokenLineDiff = useMemo(() => {
    if (!spokenTranscript.trim() || !currentLine) return null;
    const expectedWords = currentLine.text.split(/\s+/);
    const spokenSet = new Set(
      spokenTranscript
        .split(/\s+/)
        .map(normalizeSpokenToken)
        .filter(Boolean)
    );
    const items = expectedWords.map((word) => ({
      word,
      matched: spokenSet.has(normalizeSpokenToken(word)),
    }));
    const matchedCount = items.filter((item) => item.matched).length;
    const accuracy = Math.round((matchedCount / Math.max(1, items.length)) * 100);
    return { items, accuracy };
  }, [spokenTranscript, currentLine]);

  const savedPhraseSet = useMemo(
    () => new Set(data.customVocab.map((w) => w.word.toLowerCase())),
    [data.customVocab]
  );

  const handleSaveKeyPhrase = (phrase: string, meaning: string) => {
    if (savedPhraseSet.has(phrase.toLowerCase())) return;
    addCustomVocab({
      id: `custom-v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      word: phrase,
      pos: 'phrase',
      ipa: `/${phrase.toLowerCase()}/`,
      definition: meaning,
      example: currentLine?.text ?? `Heard in "${activeSession.title}".`,
      level: activeSession.level,
      category: 'Personal Deck',
    });
    setSessionToast(`Saved “${phrase}” to your Personal Vocabulary Deck.`);
    window.setTimeout(() => setSessionToast(null), 3500);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 pb-4 border-b border-rule">
        <div className="space-y-1">
          <p className="font-mono text-[11px] sm:text-xs text-muted">
            Curated YouTube talks · 100% offline voice synthesis · Local self-recording
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Shadowing Studio
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink hover:border-accent/60 transition-colors whitespace-nowrap shrink-0 min-h-[44px] surface-card"
        >
          <Plus className="w-4 h-4 text-accent" />
          <span>Add Custom Video</span>
        </button>
      </div>

      {/* Add Custom YouTube Video Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddCustomVideo}
          className="rounded-xl border border-rule border-t-2 border-t-ink bg-paper-2 p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-ink">
              Add Your Own YouTube Shadowing Clip
            </h2>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              aria-label="Close form"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-[10px] text-muted hover:bg-paper hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="custom-yt-url" className="block text-xs font-semibold text-ink mb-1">
                YouTube URL or Video ID
              </label>
              <input
                id="custom-yt-url"
                type="text"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://youtu.be/..."
                className="w-full rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
              />
            </div>

            <div>
              <label htmlFor="custom-yt-title" className="block text-xs font-semibold text-ink mb-1">
                Session Title
              </label>
              <input
                id="custom-yt-title"
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., BBC Podcast Excerpt"
                className="w-full rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted min-h-[42px]"
              />
            </div>

            <div>
              <label htmlFor="custom-yt-level" className="block text-xs font-semibold text-ink mb-1">
                Difficulty Level
              </label>
              <select
                id="custom-yt-level"
                value={customLevel}
                onChange={(e) => setCustomLevel(e.target.value as Level)}
                className="w-full rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink min-h-[42px]"
              >
                <option value="beginner">Beginner (A1–A2)</option>
                <option value="intermediate">Intermediate (B1–B2)</option>
                <option value="advanced">Advanced (C1–C2)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="custom-yt-script" className="block text-xs font-semibold text-ink mb-1">
              Transcript Lines (one sentence per line — works offline with voice synthesis)
            </label>
            <textarea
              id="custom-yt-script"
              rows={4}
              value={customScript}
              onChange={(e) => setCustomScript(e.target.value)}
              placeholder="Paste sentences from the video, one per line..."
              className="w-full rounded-[10px] border border-rule bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted"
            />
          </div>

          {customError && <p className="text-xs font-medium text-err">{customError}</p>}

          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-[10px] border border-rule bg-paper px-4 py-2 text-xs font-semibold text-ink min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[10px] border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 min-h-[40px]"
            >
              Save Locally
            </button>
          </div>
        </form>
      )}

      {/* Level Filter Strip + Search + Talk Catalogue */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-[10px] border capitalize transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  levelFilter === lvl
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-paper-2 border-rule text-ink-2 hover:border-ink/40'
                }`}
              >
                {lvl === 'all' ? `All Talks (${allSessions.length})` : lvl}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter talks, speakers, topics..."
              aria-label="Filter shadowing talks"
              className="w-full rounded-[10px] border border-rule bg-paper-2 pl-9 pr-3 py-2 text-xs sm:text-sm text-ink placeholder:text-muted min-h-[40px]"
            />
          </div>
        </div>

        {/* Talk Selector Grid */}
        {filteredSessions.length === 0 ? (
          <div className="rounded-xl border border-rule bg-paper-2 p-6 text-center text-sm text-muted">
            No shadowing talks match “{searchQuery}”.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSessions.map((session) => {
              const active = session.id === activeSession.id;
              const done = data.completedShadowing.includes(session.id);
              return (
                <div
                  key={session.id}
                  onClick={() => {
                    stopAutoPlay();
                    setSelectedId(session.id);
                    setActiveLineIdx(0);
                    setPeekedLines({});
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      stopAutoPlay();
                      setSelectedId(session.id);
                      setActiveLineIdx(0);
                      setPeekedLines({});
                    }
                  }}
                  className={`rounded-xl border p-4 text-left cursor-pointer transition-colors ${
                    active
                      ? 'border-accent bg-accent-soft/60'
                      : 'border-rule bg-paper-2 hover:border-ink/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="capitalize truncate font-mono">
                      {session.level} · {session.cefr} · {session.durationLabel}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-accent" />}
                      {session.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeCustomShadowing(session.id);
                          }}
                          aria-label="Delete custom session"
                          className="text-muted hover:text-err p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-ink line-clamp-1">
                    {session.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted truncate">
                    {session.speaker} · {session.topic}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Split-Screen Shadowing Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Stage: YouTube Player / Offline Audio Player + Voice Recorder */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl border border-rule bg-paper-2 overflow-hidden">
            {/* Player Mode Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-rule flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 rounded-[10px] border border-rule bg-paper">
                <button
                  type="button"
                  onClick={() => setPlayerMode('youtube')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[7px] transition-colors ${
                    playerMode === 'youtube' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                  }`}
                >
                  YouTube Video
                </button>
                <button
                  type="button"
                  onClick={() => setPlayerMode('offline')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[7px] transition-colors ${
                    playerMode === 'offline' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                  }`}
                >
                  Offline Voice Studio
                </button>
              </div>

              <a
                href={`https://www.youtube.com/watch?v=${activeSession.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              </a>
            </div>

            {/* Stage Body */}
            {playerMode === 'youtube' ? (
              isOnline ? (
                <div className="aspect-video w-full bg-ink">
                  <iframe
                    key={activeSession.youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${activeSession.youtubeId}?rel=0&modestbranding=1`}
                    title={activeSession.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full bg-paper flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <WifiOff className="w-8 h-8 text-muted" />
                  <p className="text-sm font-semibold text-ink">
                    YouTube streaming requires an internet connection.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPlayerMode('offline')}
                    className="rounded-[10px] border border-ink bg-ink px-4 py-2 text-xs font-semibold text-paper hover:opacity-90 min-h-[40px]"
                  >
                    Switch to Offline Voice Studio
                  </button>
                </div>
              )
            ) : (
              <div className="p-6 space-y-5 bg-paper">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs font-medium text-accent tabular-nums">
                    Offline Voice Synthesis · Line {activeLineIdx + 1} of {activeSession.transcript.length}
                  </p>
                  <p
                    className={`font-display text-xl sm:text-2xl font-medium text-ink leading-relaxed transition-all ${
                      currentLineHidden ? 'blur-sm select-none opacity-65' : ''
                    }`}
                  >
                    “{currentLine?.text}”
                  </p>
                  {currentLine?.focus && !currentLineHidden && (
                    <p className="text-xs text-muted pt-1">
                      Focus: {currentLine.focus}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleTogglePlayAll}
                    className="inline-flex items-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 min-h-[44px]"
                  >
                    {isPlayingAll ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlayingAll ? 'Pause Session' : 'Play with Repeat Pauses'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => speakSingleLine(activeLineIdx, false)}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-ink/40 min-h-[44px]"
                  >
                    <Volume2 className="w-4 h-4 text-accent" />
                    <span>Speak Current Line</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLoopActiveLine((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-2.5 text-xs font-semibold min-h-[44px] transition-colors ${
                      loopActiveLine
                        ? 'border-accent bg-accent-soft text-accent-soft-ink'
                        : 'border-rule bg-paper-2 text-ink hover:border-ink/40'
                    }`}
                  >
                    <Repeat className="w-4 h-4" />
                    <span>{loopActiveLine ? 'Looping Line' : 'Loop Line'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Speech Speed, Accent & Gap Controls */}
            <div className="p-5 border-t border-rule space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-muted">Offline Voice Speed</span>
                  <div className="flex items-center gap-1.5">
                    {[0.65, 0.85, 1.0, 1.15].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setSpeed(r)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-mono tabular-nums transition-colors ${
                          speed === r
                            ? 'bg-ink text-paper border-ink'
                            : 'bg-paper border-rule text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-muted">Repeat Gap (Pause)</span>
                  <div className="flex items-center gap-1.5">
                    {[2, 3, 5].map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setPauseGapSec(sec)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-mono tabular-nums transition-colors ${
                          pauseGapSec === sec
                            ? 'bg-ink text-paper border-ink'
                            : 'bg-paper border-rule text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {sec}s
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-muted">Accent</span>
                  <div className="flex items-center gap-1.5">
                    {(['en-US', 'en-GB'] as const).map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setAccent(a)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          accent === a
                            ? 'bg-ink text-paper border-ink'
                            : 'bg-paper border-rule text-ink-2 hover:border-ink/40'
                        }`}
                      >
                        {a === 'en-US' ? 'US' : 'UK'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Local Self-Recorder Comparison Card */}
          <div className="rounded-xl border border-rule bg-paper-2 p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-ink">Compare Your Voice Locally</h2>
                <p className="text-xs text-muted mt-0.5">
                  Record yourself shadowing the current line—audio stays strictly inside your browser tab.
                </p>
              </div>

              {!isRecording ? (
                <button
                  type="button"
                  onClick={() => void handleStartRecording()}
                  className="inline-flex items-center gap-2 rounded-[10px] border border-ink bg-ink px-3.5 py-2 text-xs font-semibold text-paper hover:opacity-90 shrink-0 min-h-[42px]"
                >
                  <Mic className="w-4 h-4" />
                  <span>Record</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  className="inline-flex items-center gap-2 rounded-[10px] border border-err bg-err px-3.5 py-2 text-xs font-semibold text-accent-ink hover:opacity-90 shrink-0 min-h-[42px] tabular-nums"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop ({formatTimer(recordingSec)})</span>
                </button>
              )}
            </div>

            {micError && <p className="text-xs font-medium text-err">{micError}</p>}

            {recordedUrl && (
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-2.5">
                <audio controls src={recordedUrl} className="w-full h-10" />
                <a
                  href={recordedUrl}
                  download={`iwle-shadowing-${activeSession.id}.webm`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-rule bg-paper px-3 py-2 text-xs font-semibold text-ink hover:border-ink/40 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Download className="w-3.5 h-3.5 text-muted" />
                  <span>Save Audio</span>
                </a>
              </div>
            )}

            {/* Instant Pronunciation Match via Browser Speech Recognition */}
            <div className="pt-3.5 border-t border-rule space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-bold text-ink">
                    Spoken Accuracy Check (Line {activeLineIdx + 1})
                  </h3>
                  <p className="text-[11px] text-muted mt-0.5">
                    Read the active line aloud to highlight matched words immediately (+6 XP at ≥75%).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleSpeechCheck}
                  className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-2 text-xs font-semibold min-h-[38px] transition-colors ${
                    isListeningCheck
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink hover:border-ink/40'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{isListeningCheck ? 'Listening… Stop' : 'Speak & Check'}</span>
                </button>
              </div>

              {speechCheckError && (
                <p className="text-xs text-err leading-relaxed">{speechCheckError}</p>
              )}

              {spokenLineDiff && (
                <div className="rounded-[10px] border border-rule bg-paper p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold tabular-nums ${
                        spokenLineDiff.accuracy >= 75 ? 'text-ok' : 'text-warn'
                      }`}
                    >
                      Word Match: {spokenLineDiff.accuracy}%
                      {spokenLineDiff.accuracy >= 75 ? ' (+6 XP)' : ''}
                    </span>
                    <span className="text-[11px] text-muted truncate max-w-[220px]">
                      Heard: “{spokenTranscript}”
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed flex flex-wrap gap-1">
                    {spokenLineDiff.items.map((item, idx) => (
                      <span
                        key={`sp-${idx}`}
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
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Deck: Ruled Interactive Transcript & Key Phrases */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-xl border border-rule bg-paper-2 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-ink">
              <div>
                <h2 className="text-lg font-bold text-ink">{activeSession.title}</h2>
                <p className="text-xs text-muted mt-1">
                  Tap any line to hear it spoken offline and shadow immediately.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHideTranscript((v) => !v);
                    setPeekedLines({});
                  }}
                  aria-pressed={hideTranscript}
                  className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px] transition-colors ${
                    hideTranscript
                      ? 'border-accent bg-accent-soft text-accent-soft-ink'
                      : 'border-rule bg-paper text-ink hover:border-ink/40'
                  }`}
                >
                  {hideTranscript ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{hideTranscript ? 'Reveal Script' : 'Blind Listening'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCompleteSession}
                  className={`inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px] transition-colors ${
                    isCompleted
                      ? 'bg-accent-soft text-accent-soft-ink'
                      : 'border border-ink bg-ink text-paper hover:opacity-90'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'Practiced · Log Again' : 'Complete Session'}</span>
                </button>
              </div>
            </div>

            {sessionToast && (
              <p className="text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-[10px] px-3 py-2">
                {sessionToast}
              </p>
            )}

            <div className="divide-y divide-rule">
              {activeSession.transcript.map((line, idx) => {
                const isSelected = idx === activeLineIdx;
                const practiced = Boolean(practicedLines[line.id]);
                const masked = hideTranscript && !peekedLines[line.id];
                return (
                  <div
                    key={line.id}
                    className={`py-3.5 px-3 rounded-lg transition-colors ${
                      isSelected ? 'bg-accent-soft/65' : 'hover:bg-paper'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          stopAutoPlay();
                          speakSingleLine(idx, false);
                        }}
                        className="flex-1 text-left space-y-1 min-w-0"
                      >
                        <div className="flex items-center gap-2 text-[11px] font-mono text-muted tabular-nums">
                          <span>{String(idx + 1).padStart(2, '0')}</span>
                          <span>·</span>
                          <span>
                            0:{String(line.startSec).padStart(2, '0')}–0:{String(line.endSec).padStart(2, '0')}
                          </span>
                          {practiced && (
                            <span className="font-sans font-semibold text-accent">· Spoken</span>
                          )}
                        </div>
                        <p
                          className={`text-sm sm:text-[15px] text-ink leading-relaxed transition-all ${
                            masked ? 'blur-[5px] select-none opacity-65' : ''
                          }`}
                        >
                          {line.text}
                        </p>
                        {line.focus && !masked && (
                          <p className="text-xs text-muted">
                            Pronunciation focus: {line.focus}
                          </p>
                        )}
                      </button>

                      <div className="flex items-center gap-1 shrink-0 mt-1">
                        {hideTranscript && (
                          <button
                            type="button"
                            onClick={() =>
                              setPeekedLines((prev) => ({
                                ...prev,
                                [line.id]: !prev[line.id],
                              }))
                            }
                            aria-label={masked ? 'Peek line text' : 'Hide line text'}
                            className="p-1.5 rounded-md text-muted hover:text-ink hover:bg-paper-2 transition-colors"
                          >
                            {masked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoPlay();
                            speakSingleLine(idx, false);
                          }}
                          aria-label={`Speak line ${idx + 1}`}
                          className="p-1.5 rounded-md hover:bg-paper-2 transition-colors"
                        >
                          <Volume2 className={`w-4 h-4 ${isSelected ? 'text-accent' : 'text-muted'}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {activeSession.keyPhrases.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">Key Expressions from This Talk</h3>
                <span className="font-mono text-[11px] text-muted hidden sm:inline">
                  Shortcuts: R = Replay · ↑/↓ = Step lines
                </span>
              </div>
              <dl className="border-t border-ink divide-y divide-rule">
                {activeSession.keyPhrases.map((kp) => {
                  const alreadySaved = savedPhraseSet.has(kp.phrase.toLowerCase());
                  return (
                    <div key={kp.phrase} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <dt className="text-sm font-semibold text-ink">{kp.phrase}</dt>
                        <dd className="text-xs text-muted mt-0.5">{kp.meaning}</dd>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSaveKeyPhrase(kp.phrase, kp.meaning)}
                          disabled={alreadySaved}
                          title={alreadySaved ? 'Saved in Personal Vocab Deck' : 'Save to Personal Vocab Deck'}
                          className={`inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-1.5 text-xs font-semibold min-h-[36px] transition-colors ${
                            alreadySaved
                              ? 'border-accent bg-accent-soft text-accent-soft-ink'
                              : 'border-rule bg-paper-2 text-ink-2 hover:border-ink/40 hover:text-ink'
                          }`}
                        >
                          {alreadySaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Saved</span>
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5 text-accent" />
                              <span className="hidden sm:inline">Save</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(kp.phrase, { accent, rate: 0.9 })}
                          aria-label={`Hear ${kp.phrase}`}
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-[10px] border border-rule bg-paper-2 text-muted hover:text-accent hover:border-ink/40 transition-colors"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

