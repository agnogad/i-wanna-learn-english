import React, { useEffect, useMemo, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Search,
  Volume2,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import type { DialogueOption, DialogueScenario, Level } from '../types';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import { speakText, stopSpeaking } from '../utils/speech';
import { useI18n } from '../i18n';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedProgressFill,
  AudioWaveBars,
  CelebrationBurst,
  EASE_OUT_EXPO,
} from './MotionPrimitives';

interface DialogueLabPanelProps {
  store: AppStore;
  level: Level;
}

interface TurnHistoryEntry {
  turnId: string;
  partnerLine: string;
  chosen: DialogueOption;
}

function deterministicShuffleOptions(options: DialogueOption[], seed: string): DialogueOption[] {
  const arr = [...options];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const DialogueLabPanel: React.FC<DialogueLabPanelProps> = ({ store, level }) => {
  const { data, recordDialogueComplete, addCustomVocab } = store;
  const { t, levelLabel } = useI18n();

  const scenarios = useMemo(
    () => DIALOGUE_SCENARIOS.filter((s) => s.level === level),
    [level]
  );

  const [selectedId, setSelectedId] = useState<string>(() => scenarios[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [turnIdx, setTurnIdx] = useState<number>(0);
  const [history, setHistory] = useState<TurnHistoryEntry[]>([]);
  const [pendingChoice, setPendingChoice] = useState<DialogueOption | null>(null);
  const [finished, setFinished] = useState<boolean>(false);
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>(() => data.audioPrefs.accent || 'en-US');
  const [autoSpeak, setAutoSpeak] = useState<boolean>(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const filteredScenarios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return scenarios;
    return scenarios.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.setting.toLowerCase().includes(q) ||
        s.partnerRole.toLowerCase().includes(q) ||
        s.cefr.toLowerCase().includes(q)
    );
  }, [scenarios, searchQuery]);

  const completedInLevel = useMemo(
    () => scenarios.filter((s) => data.completedDialogues.includes(s.id)).length,
    [scenarios, data.completedDialogues]
  );

  const playVoice = (key: string, text: string, rate = 0.92) => {
    setSpeakingId(key);
    speakText(text, {
      accent,
      rate,
      onEnd: () => setSpeakingId((cur) => (cur === key ? null : cur)),
      onError: () => setSpeakingId((cur) => (cur === key ? null : cur)),
    });
  };

  useEffect(() => {
    if (scenarios.length > 0 && !scenarios.some((s) => s.id === selectedId)) {
      stopSpeaking();
      setSpeakingId(null);
      setSelectedId(scenarios[0].id);
      setSearchQuery('');
      setTurnIdx(0);
      setHistory([]);
      setPendingChoice(null);
      setFinished(false);
    }
  }, [scenarios, selectedId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const activeScenario: DialogueScenario | undefined =
    scenarios.find((s) => s.id === selectedId) ?? scenarios[0];

  const activeTurn = activeScenario?.turns[turnIdx];

  const shuffledOptions = useMemo(() => {
    if (!activeTurn || !activeScenario) return [];
    return deterministicShuffleOptions(activeTurn.options, `${activeScenario.id}-${activeTurn.id}`);
  }, [activeScenario, activeTurn]);

  const savedSet = useMemo(
    () => new Set(data.customVocab.map((w) => w.word.toLowerCase())),
    [data.customVocab]
  );

  if (!activeScenario) return null;

  const isCompleted = data.completedDialogues.includes(activeScenario.id);

  const handleSelectScenario = (id: string) => {
    stopSpeaking();
    setSelectedId(id);
    setTurnIdx(0);
    setHistory([]);
    setPendingChoice(null);
    setFinished(false);
    setSavedNotice(null);
  };

  const handleRestart = () => {
    stopSpeaking();
    setTurnIdx(0);
    setHistory([]);
    setPendingChoice(null);
    setFinished(false);
  };

  const handlePickOption = (opt: DialogueOption) => {
    if (pendingChoice || !activeTurn) return;
    setPendingChoice(opt);
    if (autoSpeak) {
      speakText(opt.partnerReply, { accent, rate: 0.94 });
    }
  };

  const handleAdvanceTurn = () => {
    if (!pendingChoice || !activeTurn) return;
    const nextHistory: TurnHistoryEntry[] = [
      ...history,
      {
        turnId: activeTurn.id,
        partnerLine: activeTurn.partnerLine,
        chosen: pendingChoice,
      },
    ];
    setHistory(nextHistory);
    setPendingChoice(null);

    if (turnIdx + 1 >= activeScenario.turns.length) {
      const optimalCount = nextHistory.filter((h) => h.chosen.quality === 'optimal').length;
      recordDialogueComplete(activeScenario.id, optimalCount, activeScenario.turns.length);
      setFinished(true);
      return;
    }

    const nextIdx = turnIdx + 1;
    setTurnIdx(nextIdx);
    if (autoSpeak) {
      const nextLine = activeScenario.turns[nextIdx]?.partnerLine;
      if (nextLine && !nextLine.startsWith('(')) {
        speakText(nextLine, { accent, rate: 0.94 });
      }
    }
  };

  const handleSaveExpression = (expression: string, meaning: string) => {
    if (savedSet.has(expression.toLowerCase())) return;
    addCustomVocab({
      id: `custom-v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      word: expression,
      pos: 'phrase',
      ipa: `/${expression.toLowerCase()}/`,
      definition: meaning,
      example: `Used during “${activeScenario.title}” (${activeScenario.setting}).`,
      level: activeScenario.level,
      category: 'Dialogue Deck',
    });
    setSavedNotice(`Saved “${expression}” to your Personal Vocabulary Deck.`);
    window.setTimeout(() => setSavedNotice(null), 3000);
  };

  // Keyboard shortcuts: 1-3 to pick a response, Enter to continue
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (finished || !activeTurn) return;
      if (!pendingChoice && (e.key === '1' || e.key === '2' || e.key === '3')) {
        const opt = shuffledOptions[Number(e.key) - 1];
        if (opt) {
          e.preventDefault();
          handlePickOption(opt);
        }
      } else if (pendingChoice && e.key === 'Enter') {
        e.preventDefault();
        handleAdvanceTurn();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const optimalCount = history.filter((h) => h.chosen.quality === 'optimal').length;
  const acceptableCount = history.filter((h) => h.chosen.quality === 'acceptable').length;
  const fluencyScore = finished
    ? Math.round(
        ((optimalCount * 100 + acceptableCount * 70) / Math.max(1, activeScenario.turns.length * 100)) *
          100
      )
    : 0;
  const turnProgressPct = finished
    ? 100
    : Math.round(((turnIdx + (pendingChoice ? 1 : 0)) / Math.max(1, activeScenario.turns.length)) * 100);

  return (
    <div className="space-y-5">
      {/* Compact Browse & Search Bar */}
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
              placeholder={t('dialogue.searchPlaceholder')}
              aria-label={t('dialogue.searchPlaceholder')}
              className="w-full rounded-xl border border-rule bg-paper-2 pl-9 pr-3 py-2 text-xs text-ink placeholder:text-muted min-h-[40px]"
            />
          </div>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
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
              style={{ width: `${Math.round((completedInLevel / Math.max(1, scenarios.length)) * 100)}%` }}
            />
          </div>
          <span className="font-mono text-xs text-muted tabular-nums">
            {completedInLevel}/{scenarios.length} {t('common.completed')}
          </span>
        </div>
      </div>

      {/* Scenario Selector Rail */}
      {filteredScenarios.length === 0 ? (
        <div className="rounded-2xl border border-rule bg-paper-2 p-5 text-center space-y-2">
          <p className="text-xs font-semibold text-ink">{t('ref.noMatches')}</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-xs font-bold text-accent hover:underline"
          >
            {t('ref.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
          {filteredScenarios.map((sc, idx) => {
            const active = sc.id === activeScenario.id;
            const done = data.completedDialogues.includes(sc.id);
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`shrink-0 w-[238px] sm:w-[252px] snap-start rounded-2xl border p-4 text-left transition-[border-color,background-color,transform] duration-150 surface-interactive ${
                  active
                    ? 'border-accent bg-accent-soft/45'
                    : 'border-rule bg-paper-2 hover:border-accent/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted tabular-nums">
                  <span>
                    {String(idx + 1).padStart(2, '0')} · {sc.cefr} · {sc.turns.length} turns
                  </span>
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-ok shrink-0" />}
                </div>
                <p className={`mt-1.5 text-sm font-bold line-clamp-2 leading-snug ${active ? 'text-accent-soft-ink' : 'text-ink'}`}>
                  {sc.title}
                </p>
                <p className="mt-1 text-xs text-muted truncate">{sc.setting}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Roleplay Studio Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Live Branching Conversation Stage */}
        <section className="lg:col-span-8 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-rule">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                <span>{levelLabel(activeScenario.level)}</span>
                <span>·</span>
                <span>{activeScenario.cefr}</span>
                <span>·</span>
                <span>{activeScenario.setting}</span>
                {isCompleted && (
                  <span className="font-sans inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>·</span>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('common.completed')}</span>
                  </span>
                )}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                {activeScenario.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex items-center p-0.5 rounded-xl border border-rule bg-paper">
                {(['en-US', 'en-GB'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setAccent(code)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors min-h-[30px] ${
                      accent === code ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {code === 'en-US' ? 'US' : 'UK'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAutoSpeak((v) => !v)}
                aria-pressed={autoSpeak}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors min-h-[34px] ${
                  autoSpeak
                    ? 'border-accent bg-accent-soft text-accent-soft-ink'
                    : 'border-rule bg-paper text-ink-2 hover:border-ink/40'
                }`}
              >
                {autoSpeak ? t('dialogue.autoVoiceOn') : t('dialogue.autoVoiceOff')}
              </button>
            </div>
          </div>

          {/* Conversation Transcript History */}
          {history.length > 0 && (
            <div className="space-y-3 pb-4 border-b border-rule">
              {history.map((entry, idx) => (
                <motion.div
                  key={entry.turnId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-2 text-sm"
                >
                  <div className="max-w-[92%] flex items-start justify-between gap-3 rounded-2xl rounded-tl-md border border-rule/80 bg-paper/85 px-4 py-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-muted">
                        Turn {idx + 1} · {activeScenario.partnerRole}
                      </p>
                      <p className="text-ink mt-0.5 leading-relaxed">{entry.partnerLine}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(entry.partnerLine, { accent, rate: 0.94 })}
                      aria-label="Replay partner line"
                      className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border border-rule bg-paper-2 text-muted hover:text-accent shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="ml-auto max-w-[92%] flex items-start justify-between gap-3 rounded-2xl rounded-tr-md border border-accent/25 bg-accent-soft/45 px-4 py-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-accent">
                        You · {entry.chosen.quality === 'optimal' ? 'Natural & Idiomatic' : entry.chosen.quality === 'acceptable' ? 'Acceptable' : 'Needs Softening'}
                      </p>
                      <p className="text-ink font-medium mt-0.5 leading-relaxed">
                        {entry.chosen.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(entry.chosen.text, { accent, rate: 0.92 })}
                      aria-label="Hear your line"
                      className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border border-rule/80 bg-paper text-muted hover:text-accent shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Active Turn OR Completion Summary */}
          <AnimatePresence mode="wait" initial={false}>
          {finished ? (
            <motion.div
              key="dialogue-finished"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative overflow-hidden rounded-2xl border border-rule bg-paper p-6 sm:p-8 text-center space-y-4"
            >
              <CelebrationBurst active={fluencyScore >= 70} />
              <p className="relative z-10 text-xs font-semibold text-accent">
                {t('dialogue.roleplayComplete')}
              </p>
              <p className="relative z-10 font-display text-5xl font-semibold text-ink tabular-nums">
                {fluencyScore}%
              </p>
              <p className="relative z-10 text-sm text-ink-2 max-w-md mx-auto leading-relaxed tabular-nums">
                {optimalCount} / {activeScenario.turns.length} (+{Math.max(14, optimalCount * 6 + 4)} XP)
              </p>
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-4 py-2 text-xs font-semibold text-ink hover:border-ink/40 min-h-[42px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('dialogue.restartScene')}</span>
                </button>
                {scenarios.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const curIdx = scenarios.findIndex((s) => s.id === activeScenario.id);
                      const next = scenarios[(curIdx + 1) % scenarios.length];
                      handleSelectScenario(next.id);
                    }}
                    className="btn-meadow rounded-xl px-5 py-2 text-xs sm:text-sm font-bold min-h-[42px]"
                  >
                    {t('dialogue.nextScene')}
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            activeTurn && (
              <motion.div
                key={`${activeScenario.id}-${turnIdx}`}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="space-y-5"
              >
                {/* Turn Progress + Slim Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted tabular-nums">
                    <span className="font-mono">
                      {turnIdx + 1} / {activeScenario.turns.length} · {activeScenario.partnerRole}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="hidden md:inline text-[11px] font-mono text-muted/80">
                        {t('dialogue.shortcutsHint')}
                      </span>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-ink"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t('dialogue.restartScene')}</span>
                      </button>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-paper-3 overflow-hidden">
                    <AnimatedProgressFill percent={turnProgressPct} className="bg-accent" />
                  </div>
                </div>

                {/* Partner Prompt Bubble */}
                <div className="rounded-2xl border border-rule bg-paper p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="text-xs font-semibold text-accent">
                        {activeScenario.partnerRole}
                      </span>
                      <p className="font-display text-lg sm:text-xl font-medium text-ink leading-relaxed">
                        “{activeTurn.partnerLine}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => playVoice(`turn-${activeTurn.id}`, activeTurn.partnerLine, 0.92)}
                      aria-label={t('common.listen')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-ink bg-ink px-3.5 py-2 text-xs font-semibold text-paper hover:opacity-90 shrink-0 min-h-[40px]"
                    >
                      {speakingId === `turn-${activeTurn.id}` ? (
                        <AudioWaveBars active className="text-paper" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{t('common.listen')}</span>
                    </button>
                  </div>
                  <p className="text-xs text-muted pt-2 border-t border-rule-2 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{t('dialogue.yourGoal')}: {activeTurn.contextCue}</span>
                  </p>
                </div>

                {/* 3 Pragmatic Response Choices */}
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-muted">{t('dialogue.yourResponse')}:</p>
                  {shuffledOptions.map((opt, idx) => {
                    const isPicked = pendingChoice?.text === opt.text;
                    let style = 'border-rule bg-paper hover:border-ink/50 text-ink';
                    if (pendingChoice) {
                      if (opt.quality === 'optimal') {
                        style = 'border-ok bg-ok-soft text-ok-ink font-semibold animate-pop-success';
                      } else if (isPicked && opt.quality === 'awkward') {
                        style = 'border-err bg-err-soft text-err-ink animate-shake-gentle';
                      } else if (isPicked && opt.quality === 'acceptable') {
                        style = 'border-accent bg-accent-soft text-accent-soft-ink font-semibold';
                      } else {
                        style = 'border-rule bg-paper opacity-55 text-muted';
                      }
                    }

                    return (
                      <button
                        key={`${activeTurn.id}-opt-${idx}`}
                        type="button"
                        disabled={Boolean(pendingChoice)}
                        onClick={() => handlePickOption(opt)}
                        className={`w-full rounded-xl border px-4 py-3.5 text-left text-sm transition-colors flex items-start justify-between gap-3 ${style}`}
                      >
                        <span className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs text-muted shrink-0">{idx + 1}.</span>
                          <span className="leading-relaxed">{opt.text}</span>
                        </span>
                        {pendingChoice && opt.quality === 'optimal' && (
                          <span className="font-mono text-[11px] font-semibold text-ok shrink-0 mt-0.5">
                            Best
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Pragmatic Coaching & Partner Reaction */}
                {pendingChoice && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="rounded-2xl border border-rule bg-paper p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold ${
                          pendingChoice.quality === 'optimal'
                            ? 'text-ok'
                            : pendingChoice.quality === 'acceptable'
                              ? 'text-accent'
                              : 'text-err'
                        }`}
                      >
                        {pendingChoice.quality === 'optimal'
                          ? 'Native & Natural Choice'
                          : pendingChoice.quality === 'acceptable'
                            ? 'Acceptable — Can Be Even Smoother'
                            : 'Register Warning — Sounds Direct or Unnatural'}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakText(pendingChoice.text, { accent, rate: 0.9 })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-rule hover:decoration-accent underline-offset-4"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-accent" />
                        <span>{t('dialogue.practiceLine')}</span>
                      </button>
                    </div>

                    <p className="text-sm text-ink-2 leading-relaxed">{pendingChoice.feedback}</p>

                    <div className="rounded-xl border border-rule-2 bg-paper-2 p-3.5 flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-[11px] font-semibold text-muted">
                          {activeScenario.partnerRole}
                        </span>
                        <p className="text-sm text-ink italic leading-relaxed">
                          “{pendingChoice.partnerReply}”
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(pendingChoice.partnerReply, { accent, rate: 0.92 })}
                        aria-label={t('common.hear')}
                        className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg border border-rule bg-paper text-muted hover:text-accent shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleAdvanceTurn}
                      className="btn-meadow w-full rounded-xl py-2.5 text-sm font-bold min-h-[44px]"
                    >
                      {turnIdx + 1 >= activeScenario.turns.length
                        ? t('dialogue.finishRoleplay')
                        : t('dialogue.continueConv')}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )
          )}
          </AnimatePresence>
        </section>

        {/* Right: Scenario Brief & Saveable Key Expressions */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5 pb-4 border-b border-rule">
            <h3 className="text-base font-bold text-ink">{t('dialogue.roleplayBrief')}</h3>
            <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">{activeScenario.goal}</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-xs font-semibold text-muted">
                {t('dialogue.keyExpressions')}
              </h4>
            </div>

            <div className="divide-y divide-rule border-t border-rule">
              {activeScenario.keyExpressions.map((item) => {
                const alreadySaved = savedSet.has(item.expression.toLowerCase());
                return (
                  <div key={item.expression} className="py-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-semibold text-ink">
                        {item.expression}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => playVoice(`expr-${item.expression}`, item.expression, 0.9)}
                          aria-label={`${t('common.hear')} ${item.expression}`}
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-rule bg-paper text-muted hover:text-accent"
                        >
                          {speakingId === `expr-${item.expression}` ? (
                            <AudioWaveBars active className="text-accent" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={alreadySaved}
                          onClick={() => handleSaveExpression(item.expression, item.meaning)}
                          aria-label={alreadySaved ? t('common.saved') : t('common.save')}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors min-h-[30px] ${
                            alreadySaved
                              ? 'border-accent/35 bg-accent-soft text-accent-soft-ink'
                              : 'border-rule bg-paper text-ink hover:border-ink/40'
                          }`}
                        >
                          {alreadySaved ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>{t('common.saved')}</span>
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3 h-3 text-accent" />
                              <span>{t('common.save')}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-muted leading-relaxed">{item.meaning}</p>
                  </div>
                );
              })}
            </div>

            {savedNotice && (
              <p className="text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-lg px-3 py-2">
                {savedNotice}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
