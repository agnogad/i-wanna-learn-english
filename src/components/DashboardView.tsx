import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bookmark,
  ChevronRight,
  Flame,
  Moon,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Timer,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react';
import type { AppStore } from '../hooks/useAppStore';
import { getTodayKey } from '../hooks/useAppStore';
import type { Level, NavTab } from '../types';
import type { DrillType } from './ExercisesView';
import { ALL_VOCABULARY, VOCAB_COUNTS } from '../data/vocabulary';
import { ALL_GRAMMAR_LESSONS, TOTAL_GRAMMAR_QUESTIONS } from '../data/grammar';
import { CURATED_SHADOWING } from '../data/shadowing';
import { READING_PASSAGES } from '../data/readingPassages';
import { WRITING_PROMPTS } from '../data/writingPrompts';
import { DIALOGUE_SCENARIOS } from '../data/dialogues';
import { LISTENING_VIDEOS } from '../data/listeningVideos';
import {
  CLOZE_PASSAGE_EXERCISES,
  DICTATION_EXERCISES,
  ERROR_SPOT_EXERCISES,
  SENTENCE_BUILDER_EXERCISES,
} from '../data/exercises';
import { PWAInstallButton } from './PWAInstallButton';
import { speakText } from '../utils/speech';
import {
  ConversationSceneSvg,
  GoalRewardBoxSvg,
  IwleMascot,
  QuickPracticeTileArt,
  UiStylePreview,
} from './IwleIllustrations';
import {
  AnimatedNumber,
  AnimatedProgressFill,
  AudioWaveBars,
  CelebrationBurst,
  CollapsePanel,
  EASE_OUT_EXPO,
  StaggerItem,
  StaggerList,
} from './MotionPrimitives';
import {
  COLOR_PALETTES,
  getPaletteMeta,
  getUiStyleMeta,
  UI_STYLES,
} from '../data/palettes';
import { useI18n } from '../i18n';
import { QuestsAndBadgesSection } from './QuestsAndBadgesSection';
import { StudyPlansSection } from './StudyPlansSection';
import type { RefTabId } from '../data/studyPlans';

interface DashboardViewProps {
  store: AppStore;
  onNavigate: (tab: NavTab, presetLevel?: Level) => void;
  onJumpToGrammar: (lessonId: string) => void;
  onJumpToReference: () => void;
  onJumpToReferenceTab: (tab: RefTabId) => void;
  onJumpToPractice: (mode: DrillType, level: Level) => void;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  onOpenPlacement: () => void;
  onOpenDailyMix: () => void;
  onOpenMistakes: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  store,
  onNavigate,
  onJumpToGrammar,
  onJumpToReference,
  onJumpToReferenceTab,
  onJumpToPractice,
  onOpenSettings,
  onOpenPlacement,
  onOpenDailyMix,
  onOpenMistakes,
}) => {
  const { t, lang, levelLabel, weekdayLabel } = useI18n();
  const isTr = lang === 'tr';
  const { data, stats, toggleTheme, setPalette, setUiStyle, updateVocabProgress, logActivity } = store;
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(6);
  const [selectedHeatmapIdx, setSelectedHeatmapIdx] = useState<number | null>(null);
  const [showTimerPanel, setShowTimerPanel] = useState<boolean>(false);
  const [showThemePicker, setShowThemePicker] = useState<boolean>(false);
  const [wotdPlaying, setWotdPlaying] = useState<'normal' | 'slow' | null>(null);
  const activePaletteMeta = getPaletteMeta(data.palette);
  const activeStyleMeta = getUiStyleMeta(data.uiStyle);

  const greetingText = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return t('dash.greetingMorning');
    if (hour < 18) return t('dash.greetingAfternoon');
    return t('dash.greetingEvening');
  })();

  // Local Focus Sprint Timer state (5 / 10 / 15 / 25 min)
  const [sprintPresetMin, setSprintPresetMin] = useState<number>(10);
  const [sprintSecondsLeft, setSprintSecondsLeft] = useState<number>(10 * 60);
  const [sprintRunning, setSprintRunning] = useState<boolean>(false);
  const [sprintNotice, setSprintNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!sprintRunning) return;
    const id = window.setInterval(() => {
      setSprintSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sprintRunning]);

  useEffect(() => {
    if (!sprintRunning || sprintSecondsLeft > 0) return;
    setSprintRunning(false);
    const xpEarned = sprintPresetMin * 3;
    logActivity({ xp: xpEarned, minutes: sprintPresetMin });
    setSprintNotice(t('dash.sprintComplete', { min: sprintPresetMin, xp: xpEarned }));
    setSprintSecondsLeft(sprintPresetMin * 60);
  }, [sprintRunning, sprintSecondsLeft, sprintPresetMin, logActivity, t]);

  const handleSelectSprintMinutes = (mins: number) => {
    setSprintRunning(false);
    setSprintPresetMin(mins);
    setSprintSecondsLeft(mins * 60);
    setSprintNotice(null);
  };

  const formattedSprintTime = `${String(Math.floor(sprintSecondsLeft / 60)).padStart(2, '0')}:${String(
    sprintSecondsLeft % 60
  ).padStart(2, '0')}`;

  // Deterministic Word of the Day rotating daily offline
  const wordOfTheDay = useMemo(() => {
    const key = getTodayKey();
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    return ALL_VOCABULARY[hash % ALL_VOCABULARY.length];
  }, []);

  const wotdProgress = data.vocabProgress[wordOfTheDay.id];
  const wotdBookmarked = Boolean(wotdProgress?.bookmarked);
  const preferredLevel: Level = data.placementResult?.recommendedLevel ?? 'beginner';

  // Next active unit for the dark-forest "Continue Learning" hero card
  const continueTarget = useMemo(() => {
    const levelLessons = ALL_GRAMMAR_LESSONS.filter((l) => l.level === preferredLevel);
    const nextInTrack =
      levelLessons.find((l) => !data.grammarProgress[l.id]?.completed) ??
      ALL_GRAMMAR_LESSONS.find((l) => !data.grammarProgress[l.id]?.completed) ??
      ALL_GRAMMAR_LESSONS[0];

    const completedInTrack = levelLessons.filter((l) => data.grammarProgress[l.id]?.completed).length;
    const trackPct = Math.round((completedInTrack / Math.max(1, levelLessons.length)) * 100);
    const unitBest = data.grammarProgress[nextInTrack.id]?.bestScore ?? 0;
    const progressPct = unitBest > 0 ? unitBest : trackPct;

    return {
      lesson: nextInTrack,
      completedInTrack,
      totalInTrack: levelLessons.length,
      progressPct,
    };
  }, [preferredLevel, data.grammarProgress]);

  const league = useMemo(() => {
    if (stats.totalXp >= 2500) return { name: t('dash.leagueEmerald'), sub: t('dash.leagueEmeraldSub') };
    if (stats.totalXp >= 1000) return { name: t('dash.leagueGold'), sub: t('dash.leagueGoldSub') };
    if (stats.totalXp >= 300) return { name: t('dash.leagueSilver'), sub: t('dash.leagueSilverSub') };
    return { name: t('dash.leagueSprout'), sub: t('dash.leagueSproutSub') };
  }, [stats.totalXp, t]);
  const dailyGoalReached = stats.todayActivity.xp >= data.reminder.dailyGoalXp;

  // Locally computed Focus & Weak-Spot Radar
  const focusRadar = useMemo(() => {
    const items: {
      id: string;
      tag: string;
      title: string;
      detail: string;
      cta: string;
      onClick: () => void;
    }[] = [];

    const weakUnit = Object.entries(data.grammarProgress)
      .filter(([, p]) => p.attempts > 0 && p.bestScore < 85)
      .sort((a, b) => a[1].bestScore - b[1].bestScore)[0];
    if (weakUnit) {
      const lesson = ALL_GRAMMAR_LESSONS.find((l) => l.id === weakUnit[0]);
      if (lesson) {
        items.push({
          id: `radar-g-${lesson.id}`,
          tag: t('dash.radarGrammarTag', { pct: weakUnit[1].bestScore }),
          title: `${t('common.unit')} ${String(lesson.order).padStart(2, '0')}: ${lesson.title}`,
          detail: t('dash.radarGrammarDetail', { count: lesson.questions.length }),
          cta: t('common.review'),
          onClick: () => onJumpToGrammar(lesson.id),
        });
      }
    }

    if (stats.dueVocabCount > 0) {
      items.push({
        id: 'radar-srs',
        tag: t('dash.radarSrsTag', { count: stats.dueVocabCount }),
        title: t('dash.radarSrsTitle'),
        detail: t('dash.radarSrsDetail'),
        cta: t('common.review'),
        onClick: () => onNavigate('vocabulary'),
      });
    }

    const nextListening =
      LISTENING_VIDEOS.find(
        (v) => v.level === preferredLevel && !data.listeningProgress[v.id]?.completed
      ) ?? LISTENING_VIDEOS.find((v) => !data.listeningProgress[v.id]?.completed);
    if (nextListening && items.length < 3) {
      items.push({
        id: `radar-l-${nextListening.id}`,
        tag: t('dash.radarListeningTag', { cefr: nextListening.cefr }),
        title: nextListening.title,
        detail: t('dash.radarListeningDetail', {
          channel: nextListening.channel,
          count: nextListening.questions.length,
        }),
        cta: t('common.watch'),
        onClick: () => onJumpToPractice('listening', nextListening.level),
      });
    }

    const nextDialogue =
      DIALOGUE_SCENARIOS.find(
        (d) => d.level === preferredLevel && !data.completedDialogues.includes(d.id)
      ) ?? DIALOGUE_SCENARIOS.find((d) => !data.completedDialogues.includes(d.id));
    if (nextDialogue && items.length < 3) {
      items.push({
        id: `radar-d-${nextDialogue.id}`,
        tag: t('dash.radarDialogueTag', { cefr: nextDialogue.cefr }),
        title: nextDialogue.title,
        detail: t('dash.radarDialogueDetail', {
          setting: nextDialogue.setting,
          count: nextDialogue.turns.length,
        }),
        cta: t('common.roleplay'),
        onClick: () => onJumpToPractice('dialogue', nextDialogue.level),
      });
    }

    const nextReading =
      READING_PASSAGES.find(
        (r) => r.level === preferredLevel && !data.completedReadings.includes(r.id)
      ) ?? READING_PASSAGES.find((r) => !data.completedReadings.includes(r.id));
    if (nextReading && items.length < 3) {
      items.push({
        id: `radar-r-${nextReading.id}`,
        tag: t('dash.radarReadingTag', { cefr: nextReading.cefr }),
        title: nextReading.title,
        detail: t('dash.radarReadingDetail'),
        cta: t('common.read'),
        onClick: () => onJumpToPractice('reading', nextReading.level),
      });
    }

    if (items.length < 3) {
      items.push({
        id: 'radar-ref',
        tag: t('dash.radarRefTag'),
        title: t('dash.radarRefTitle'),
        detail: t('dash.radarRefDetail'),
        cta: t('common.open'),
        onClick: onJumpToReference,
      });
    }

    return items.slice(0, 3);
  }, [
    data.grammarProgress,
    data.listeningProgress,
    data.completedDialogues,
    data.completedReadings,
    preferredLevel,
    stats.dueVocabCount,
    onJumpToGrammar,
    onJumpToPractice,
    onJumpToReference,
    onNavigate,
    t,
  ]);

  const totalExercises =
    SENTENCE_BUILDER_EXERCISES.length +
    ERROR_SPOT_EXERCISES.length +
    CLOZE_PASSAGE_EXERCISES.length +
    DICTATION_EXERCISES.length;

  const totalShadowing = CURATED_SHADOWING.length + data.customShadowing.length;

  const quickPracticeTiles: {
    id: string;
    kind: 'listening' | 'vocab' | 'shadowing' | 'dialogue' | 'reading' | 'builder' | 'writing';
    title: string;
    meta: string;
    onClick: () => void;
  }[] = [
    {
      id: 'qp-listening',
      kind: 'listening',
      title: t('dash.tileListening'),
      meta: t('dash.tileListeningMeta', { count: LISTENING_VIDEOS.length }),
      onClick: () => onJumpToPractice('listening', preferredLevel),
    },
    {
      id: 'qp-vocab',
      kind: 'vocab',
      title: t('dash.tileVocab'),
      meta: t('dash.tileVocabMeta', { count: VOCAB_COUNTS.all.toLocaleString() }),
      onClick: () => onNavigate('vocabulary', preferredLevel),
    },
    {
      id: 'qp-shadow',
      kind: 'shadowing',
      title: t('dash.tileShadowing'),
      meta: t('dash.tileShadowingMeta', { count: totalShadowing }),
      onClick: () => onNavigate('shadowing', preferredLevel),
    },
    {
      id: 'qp-dialogue',
      kind: 'dialogue',
      title: t('dash.tileDialogues'),
      meta: t('dash.tileDialoguesMeta', { count: DIALOGUE_SCENARIOS.length }),
      onClick: () => onJumpToPractice('dialogue', preferredLevel),
    },
    {
      id: 'qp-reading',
      kind: 'reading',
      title: t('dash.tileReading'),
      meta: t('dash.tileReadingMeta', { count: READING_PASSAGES.length }),
      onClick: () => onJumpToPractice('reading', preferredLevel),
    },
    {
      id: 'qp-builder',
      kind: 'builder',
      title: t('dash.tileDrills'),
      meta: t('dash.tileDrillsMeta', { count: totalExercises }),
      onClick: () => onJumpToPractice('builder', preferredLevel),
    },
    {
      id: 'qp-writing',
      kind: 'writing',
      title: t('dash.tileWriting'),
      meta: t('dash.tileWritingMeta', { count: WRITING_PROMPTS.length }),
      onClick: () => onJumpToPractice('writing', preferredLevel),
    },
  ];

  const levelBreakdown = useMemo(() => {
    const levels: { key: Level; label: string; cefr: string }[] = [
      { key: 'beginner', label: levelLabel('beginner'), cefr: 'A1–A2' },
      { key: 'intermediate', label: levelLabel('intermediate'), cefr: 'B1–B2' },
      { key: 'advanced', label: levelLabel('advanced'), cefr: 'C1–C2' },
    ];

    return levels.map((lvl) => {
      const words = ALL_VOCABULARY.filter((w) => w.level === lvl.key);
      const wordsMastered = words.filter((w) => data.vocabProgress[w.id]?.status === 'mastered').length;
      const grammar = ALL_GRAMMAR_LESSONS.filter((g) => g.level === lvl.key);
      const grammarDone = grammar.filter((g) => data.grammarProgress[g.id]?.completed).length;

      const levelExIds = [
        ...SENTENCE_BUILDER_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
        ...ERROR_SPOT_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
        ...CLOZE_PASSAGE_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
        ...DICTATION_EXERCISES.filter((e) => e.level === lvl.key).map((e) => e.id),
      ];
      const exDone = levelExIds.filter((id) => data.completedExercises.includes(id)).length;

      const overallPct = Math.round(
        ((wordsMastered / Math.max(1, words.length)) * 0.4 +
          (grammarDone / Math.max(1, grammar.length)) * 0.4 +
          (exDone / Math.max(1, levelExIds.length)) * 0.2) *
          100
      );

      return {
        ...lvl,
        totalWords: words.length,
        wordsMastered,
        totalGrammar: grammar.length,
        grammarDone,
        totalExercises: levelExIds.length,
        exDone,
        overallPct,
      };
    });
  }, [data.vocabProgress, data.grammarProgress, data.completedExercises, levelLabel]);

  const maxChartXp = Math.max(data.reminder.dailyGoalXp, ...stats.last7Days.map((d) => d.xp), 20);
  const inspectedDay = stats.last7Days[selectedDayIndex] ?? stats.last7Days[6];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Top Greeting + Peeking Mascot + Quick Utility Row */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
              {greetingText}
            </h1>
            <p className="text-sm sm:text-base text-muted font-medium">
              {stats.streak > 0 ? t('dash.subStreak') : t('dash.subFresh')}
            </p>
          </div>
          {/* Mobile Mascot Peek (tapping opens companion theme switcher) */}
          <button
            type="button"
            onClick={() => setShowThemePicker((v) => !v)}
            aria-label={`${activePaletteMeta.companion} (${activePaletteMeta.name})`}
            title={`${activePaletteMeta.companion} · ${activePaletteMeta.name}`}
            className="md:hidden -mb-4 shrink-0 rounded-2xl focus-visible:outline-none"
          >
            <IwleMascot
              palette={data.palette}
              className="w-[74px] h-[68px]"
              mood={dailyGoalReached ? 'cheer' : 'peek'}
            />
          </button>
        </div>

        {/* Clean Single-Line Quick Utilities */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setShowThemePicker((v) => !v)}
            aria-expanded={showThemePicker}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
              showThemePicker
                ? 'border-accent/60 bg-accent-soft text-accent-soft-ink'
                : 'border-rule bg-paper-2 text-ink-2 hover:text-ink hover:border-accent/50'
            }`}
          >
            <Palette className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>
              {activeStyleMeta.id === 'default'
                ? activePaletteMeta.name
                : `${activePaletteMeta.name} · ${activeStyleMeta.name}`}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPlacement}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink-2 hover:text-ink hover:border-accent/50 transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <Award className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>
              {data.placementResult ? `CEFR ${data.placementResult.cefr}` : t('dash.cefrCheck')}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={data.theme === 'dark' ? t('dash.switchToLight') : t('dash.switchToDark')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rule bg-paper-2 px-3 py-2 text-xs font-semibold text-ink-2 hover:text-ink hover:border-accent/50 transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            {data.theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                <span>{t('common.light')}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                <span>{t('common.dark')}</span>
              </>
            )}
          </button>

          <PWAInstallButton variant="subtle" />
        </div>
      </section>

      {/* Expandable Inline Color Theme & Companion Picker */}
      <CollapsePanel open={showThemePicker}>
        <section
          aria-label={t('dash.chooseThemeTitle')}
          className="rounded-2xl border border-rule bg-paper-2 surface-card p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                {t('dash.chooseThemeTitle')}
              </h2>
              <p className="text-xs text-muted">
                {t('dash.chooseThemeDesc')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowThemePicker(false)}
              className="text-xs font-bold text-accent hover:underline px-2 py-1 min-h-[36px]"
            >
              {t('common.done')}
            </button>
          </div>

          <StaggerList stagger={0.015} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {COLOR_PALETTES.map((pal) => {
              const active = data.palette === pal.id;
              return (
                <StaggerItem key={pal.id}>
                  <button
                    type="button"
                    onClick={() => setPalette(pal.id)}
                    aria-pressed={active}
                    className={`w-full rounded-2xl border p-3 flex flex-col items-center text-center gap-1.5 transition-[border-color,background-color,transform] duration-150 surface-interactive min-h-[112px] ${
                      active
                        ? 'border-accent bg-accent-soft/55'
                        : 'border-rule bg-paper hover:border-accent/60'
                    }`}
                  >
                    <IwleMascot
                      palette={pal.id}
                      mood={active ? 'cheer' : 'peek'}
                      className="w-14 h-12"
                    />
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-ink/20"
                        style={{ backgroundColor: pal.swatch }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-bold text-ink">{pal.name}</span>
                    </div>
                    <span className="text-[11px] text-muted leading-tight">
                      {pal.companion} · {pal.species}
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerList>

          {/* Switchable Interface Design Style */}
          <div className="pt-3 border-t border-rule/80 space-y-2.5">
            <div>
              <h3 className="font-display text-sm font-bold text-ink">
                {t('dash.stylePickerTitle')}
              </h3>
              <p className="text-xs text-muted">
                {t('dash.stylePickerDesc')}
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {UI_STYLES.map((st) => {
                const active = (data.uiStyle ?? 'default') === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setUiStyle(st.id)}
                    aria-pressed={active}
                    className={`w-full rounded-2xl border p-2.5 flex flex-col items-start text-left gap-1.5 transition-[border-color,background-color,transform] duration-150 surface-interactive min-h-[104px] ${
                      active
                        ? 'border-accent bg-accent-soft/55'
                        : 'border-rule bg-paper hover:border-accent/60'
                    }`}
                  >
                    <UiStylePreview styleId={st.id} className="w-full h-11" />
                    <div className="w-full flex items-center justify-between gap-1 px-0.5">
                      <span className="text-xs font-bold text-ink truncate">{st.name}</span>
                      <span className="text-[10px] font-mono text-muted shrink-0">{st.tagline}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </CollapsePanel>

      {/* Main Above-the-Fold Grid: Mobile Vertical Stack / Desktop 12-Col Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-start">
        {/* Left/Primary Column (7 cols on Desktop): 3-Card Stat Strip + Deep Hero */}
        <div className="lg:col-span-7 space-y-5">
          {/* 3-Card Compact Stat Strip (Streak · XP · Level/League) */}
          <div className="relative">
            {/* Desktop Mascot peeking right above the third card (click to switch buddy/theme) */}
            <button
              type="button"
              onClick={() => setShowThemePicker((v) => !v)}
              aria-label={`Active companion: ${activePaletteMeta.companion} (${activePaletteMeta.name} theme). Click to switch color theme.`}
              title={`${activePaletteMeta.companion} (${activePaletteMeta.name}) · Click to switch theme`}
              className="hidden md:block absolute -top-[54px] right-6 hover:-translate-y-1 transition-transform rounded-2xl focus-visible:outline-none"
            >
              <IwleMascot
                palette={data.palette}
                className="w-[78px] h-[72px]"
                mood={dailyGoalReached ? 'cheer' : 'peek'}
              />
            </button>

            <StaggerList stagger={0.015} className="grid grid-cols-3 gap-3 sm:gap-4">
              {/* Streak Card */}
              <StaggerItem className="group rounded-2xl border border-rule bg-paper-2 surface-card p-3.5 sm:p-5 flex flex-col items-center text-center">
                <span className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center mb-2">
                  <Flame className="w-5 h-5 text-accent" aria-hidden="true" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-muted">{t('dash.streak')}</span>
                <span className="font-display text-2xl sm:text-[28px] font-bold text-ink tabular-nums leading-tight mt-0.5">
                  <AnimatedNumber value={stats.streak} />
                </span>
                <span className="text-[11px] text-muted">
                  {stats.streak === 1 ? t('dash.day') : t('dash.days')}
                </span>
              </StaggerItem>

              {/* XP Card */}
              <StaggerItem className="group rounded-2xl border border-rule bg-paper-2 surface-card p-3.5 sm:p-5 flex flex-col items-center text-center">
                <span className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center mb-2">
                  <Zap className="w-5 h-5 text-ink-2" aria-hidden="true" />
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-muted">XP</span>
                <span className="font-display text-2xl sm:text-[28px] font-bold text-ink tabular-nums leading-tight mt-0.5">
                  <AnimatedNumber value={stats.totalXp} />
                </span>
                <span className="text-[11px] text-muted">{t('dash.totalXp')}</span>
              </StaggerItem>

              {/* League / CEFR Card (Interactive -> Placement Test) */}
              <StaggerItem className="h-full">
                <button
                  type="button"
                  onClick={onOpenPlacement}
                  className="group w-full h-full rounded-2xl border border-rule bg-paper-2 surface-interactive p-3.5 sm:p-5 flex flex-col items-center text-center hover:border-accent/60"
                >
                  <span className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center mb-2">
                    <Trophy className="w-5 h-5 text-accent" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-medium text-muted">
                    {data.placementResult ? 'CEFR' : t('dash.league')}
                  </span>
                  <span className="font-display text-2xl sm:text-[28px] font-bold text-ink leading-tight mt-0.5">
                    {data.placementResult ? data.placementResult.cefr : league.name}
                  </span>
                  <span className="text-[11px] text-accent font-semibold">
                    {data.placementResult ? t('dash.retakeCheck') : league.sub}
                  </span>
                </button>
              </StaggerItem>
            </StaggerList>
          </div>

          {/* Dominant Visual Anchor: Deep Palette Hero "Continue Learning" Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="forest-card relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-7"
          >
            <div className="relative z-10 flex items-end justify-between gap-3">
              <div className="space-y-4 flex-1 min-w-0 max-w-md">
                <div>
                  <p className="text-xs font-semibold text-[var(--hero-kicker)]">
                    {t('dash.continueLearning')}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mt-1.5">
                    {continueTarget.lesson.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/75 mt-1">
                    {t('common.unit')} {continueTarget.lesson.order} · {continueTarget.lesson.cefr} · {continueTarget.lesson.questions.length} {t('common.questions')}
                  </p>
                </div>

                {/* Theme-Adaptive Animated Progress Bar with Inline Percentage Thumb Badge */}
                <div className="space-y-2 max-w-xs pt-1">
                  <div className="relative h-3.5 w-full rounded-full bg-white/18 p-0.5 flex items-center">
                    {continueTarget.progressPct > 0 && (
                      <div className="h-full w-full rounded-full overflow-hidden">
                        <AnimatedProgressFill
                          percent={continueTarget.progressPct}
                          className="hero-progress-bar"
                        />
                      </div>
                    )}
                    <motion.span
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, delay: 0.16, ease: EASE_OUT_EXPO }}
                      style={
                        continueTarget.progressPct <= 8
                          ? { left: '0%' }
                          : continueTarget.progressPct >= 92
                            ? { right: '0%' }
                            : { left: `${continueTarget.progressPct}%`, transform: 'translateX(-50%)' }
                      }
                      className="hero-progress-thumb absolute px-2 py-0.5 rounded-full text-[10px] font-display font-extrabold text-white shadow-sm tabular-nums leading-none"
                    >
                      {continueTarget.progressPct}%
                    </motion.span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-white/75 tabular-nums">
                    <span>{t('dash.trackMastery')}</span>
                    <span>
                      {continueTarget.completedInTrack}/{continueTarget.totalInTrack} {t('common.units')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onJumpToGrammar(continueTarget.lesson.id)}
                    className="group btn-meadow inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold min-h-[44px]"
                  >
                    <span>{t('dash.continueBtn')}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('grammar', preferredLevel)}
                    className="inline-flex items-center justify-center rounded-full bg-white/12 hover:bg-white/20 border border-white/15 px-4 py-2.5 text-xs font-semibold text-white transition-colors min-h-[44px]"
                  >
                    {t('dash.viewPath')}
                  </button>
                </div>
              </div>

              {/* Conversation Illustration on bottom-right */}
              <div className="shrink-0 -mr-2 -mb-5 sm:-mb-7">
                <ConversationSceneSvg palette={data.palette} className="w-28 h-24 sm:w-44 sm:h-36" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column (5 cols on Desktop): Today's Goal Studio + Unified Action Deck */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="font-display text-lg font-bold text-ink">{t('dash.todaysGoal')}</h2>
            <button
              type="button"
              onClick={onOpenSettings}
              className="text-xs font-bold text-accent hover:underline underline-offset-4 min-h-[36px] px-1"
            >
              {t('common.edit')}
            </button>
          </div>

          {/* Block 1: Daily Goal Studio Card with Animated SVG Progress Ring + Focus Sprint Timer */}
          <div className="rounded-2xl border border-rule bg-paper-2 surface-card p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-3.5">
              <div className="flex items-center gap-3.5 min-w-0">
                {/* Circular Progress Ring */}
                <div className="relative w-[54px] h-[54px] shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 56 56"
                    className="w-full h-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="28"
                      cy="28"
                      r="23"
                      fill="none"
                      stroke="var(--color-paper-3)"
                      strokeWidth="5"
                    />
                    <circle
                      cx="28"
                      cy="28"
                      r="23"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={144.51}
                      strokeDashoffset={144.51 * (1 - Math.min(100, Math.max(0, stats.dailyGoalPct)) / 100)}
                      className="goal-ring-fill"
                    />
                  </svg>
                  <span className="absolute font-mono text-[11px] font-extrabold text-ink tabular-nums">
                    {stats.dailyGoalPct}%
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-bold text-ink leading-snug">
                    {dailyGoalReached
                      ? t('dash.dailyGoalReached')
                      : t('dash.earnXpToday', { xp: data.reminder.dailyGoalXp })}
                  </p>
                  <p className="text-xs text-muted tabular-nums mt-0.5">
                    {stats.todayActivity.xp} / {data.reminder.dailyGoalXp} XP · {Math.round(stats.todayActivity.minutes)} {t('common.min')}
                  </p>
                  {!dailyGoalReached ? (
                    <p className="text-[11px] font-semibold text-accent tabular-nums mt-0.5">
                      {t('dash.xpRemaining', {
                        xp: Math.max(0, data.reminder.dailyGoalXp - stats.todayActivity.xp),
                      })}
                    </p>
                  ) : (
                    <p className="text-[11px] text-muted tabular-nums mt-0.5">
                      {t('dash.todaySummary', {
                        words: stats.todayActivity.vocabReviewed,
                        qs: stats.todayActivity.questionsAnswered,
                      })}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative flex flex-col items-center shrink-0">
                <CelebrationBurst active={dailyGoalReached} />
                <GoalRewardBoxSvg palette={data.palette} className="w-12 h-12" reached={dailyGoalReached} />
                <span className="font-mono text-[10px] font-semibold text-muted tabular-nums -mt-1">
                  +{data.reminder.dailyGoalXp} XP
                </span>
              </div>
            </div>

            {/* Expandable Focus Sprint Timer inside Goal Card */}
            <div className="pt-3 border-t border-rule-2">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowTimerPanel((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-ink hover:text-accent transition-colors min-h-[36px]"
                >
                  <Timer className={`w-4 h-4 text-accent ${sprintRunning ? 'animate-spin' : ''}`} style={sprintRunning ? { animationDuration: '8s' } : undefined} aria-hidden="true" />
                  <span>{t('dash.focusTimer')}</span>
                  <span className="font-mono text-muted tabular-nums ml-1">{formattedSprintTime}</span>
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowTimerPanel(true);
                      setSprintNotice(null);
                      setSprintRunning((r) => !r);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-accent-soft text-accent-soft-ink px-3 py-1.5 text-xs font-bold hover:opacity-90 min-h-[36px]"
                  >
                    {sprintRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{sprintRunning ? t('common.pause') : t('common.start')}</span>
                  </button>
                </div>
              </div>

              <CollapsePanel open={showTimerPanel}>
                <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-paper px-3 py-2">
                  <div className="flex items-center gap-1">
                    {[5, 10, 15, 25].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => handleSelectSprintMinutes(mins)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold font-mono tabular-nums min-h-[32px] transition-colors ${
                          sprintPresetMin === mins
                            ? 'bg-accent text-accent-ink shadow-xs'
                            : 'bg-paper-2 text-muted hover:text-ink border border-rule'
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectSprintMinutes(sprintPresetMin)}
                    aria-label={t('common.reset')}
                    className="w-9 h-9 rounded-xl bg-paper-2 border border-rule flex items-center justify-center text-muted hover:text-ink"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </CollapsePanel>

              <AnimatePresence>
                {sprintNotice && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-2.5 text-xs font-semibold text-accent-soft-ink bg-accent-soft rounded-xl px-3 py-2"
                  >
                    {sprintNotice}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Block 2: Unified Study Deck Card (Daily 5-Min Mix · Mistake Notebook · Due Shortcut) */}
          <div className="relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card divide-y divide-rule-2">

            {/* Row 1: Daily 5-Minute Mix */}
            <button
              type="button"
              onClick={onOpenDailyMix}
              className="group w-full text-left p-4 sm:p-5 hover:bg-paper/60 transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-mono text-[11px] font-semibold text-accent tabular-nums">
                      {t('mix.badge')} · ~5 {t('common.min')}
                    </p>
                    <p className="font-display text-base font-extrabold text-ink leading-snug group-hover:text-accent transition-colors">
                      {t('mix.title')}
                    </p>
                    <p className="text-xs text-muted leading-relaxed">
                      {t('mix.cardMeta', {
                        vocab: stats.dueVocabCount > 0 ? stats.dueVocabCount : 3,
                        grammar: stats.missedGrammarCount > 0 ? Math.min(3, stats.missedGrammarCount) : 3,
                      })}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 w-9 h-9 rounded-full bg-accent text-accent-ink flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Row 2: Mistake Notebook */}
            <button
              type="button"
              onClick={onOpenMistakes}
              className="group w-full text-left px-4 sm:px-5 py-3.5 hover:bg-paper/60 transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      stats.totalWeakSpots > 0
                        ? 'bg-warn-soft text-warn'
                        : 'bg-ok-soft text-ok'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-ink leading-snug group-hover:text-accent transition-colors">
                        {t('mistakes.badge')}
                      </p>
                      {stats.totalWeakSpots > 0 && (
                        <span className="font-mono text-[11px] font-bold text-warn tabular-nums">
                          · {stats.totalWeakSpots}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted truncate mt-0.5">
                      {stats.totalWeakSpots > 0
                        ? t('mistakes.cardMeta', {
                            grammar: stats.missedGrammarCount,
                            listening: stats.missedListeningCount,
                            vocab: stats.weakVocabCount,
                          })
                        : t('mistakes.cleanSlate')}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-ink group-hover:translate-x-0.5 transition-[color,transform] shrink-0" aria-hidden="true" />
              </div>
            </button>

            {/* Row 3 (Conditional): Due Cards or Missed Grammar Shortcut */}
            {(stats.dueVocabCount > 0 || stats.missedGrammarCount > 0) && (
              <button
                type="button"
                onClick={() => onNavigate(stats.dueVocabCount > 0 ? 'vocabulary' : 'grammar')}
                className="group w-full text-left px-4 sm:px-5 py-3 bg-accent-soft/40 hover:bg-accent-soft/75 transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-accent-soft-ink truncate">
                    {stats.dueVocabCount > 0
                      ? t('dash.dueVocabBanner', {
                          count: stats.dueVocabCount,
                          unit: stats.dueVocabCount === 1 ? t('dash.cardSingular') : t('dash.cardPlural'),
                        })
                      : t('dash.missedGrammarBanner', {
                          count: stats.missedGrammarCount,
                          unit: stats.missedGrammarCount === 1 ? t('dash.itemSingular') : t('dash.itemPlural'),
                        })}
                  </p>
                  <p className="text-[11px] text-muted mt-0.5">
                    {t('dash.tapToReview')}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Quick Practice Horizontal Touch Carousel (Mobile) / 7-Card Grid (Desktop) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="font-display text-lg font-bold text-ink">{t('dash.quickPractice')}</h2>
          <button
            type="button"
            onClick={() => onNavigate('exercises', preferredLevel)}
            className="text-xs font-bold text-accent hover:underline underline-offset-4 min-h-[36px] px-1"
          >
            {t('common.seeAll')}
          </button>
        </div>

        <StaggerList
          stagger={0.015}
          delay={0.02}
          className="flex sm:grid sm:grid-cols-4 lg:grid-cols-7 gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1.5 pt-0.5"
        >
          {quickPracticeTiles.map((tile) => (
            <StaggerItem key={tile.id} className="snap-start shrink-0 w-[136px] sm:w-auto">
              <button
                type="button"
                onClick={tile.onClick}
                className="group w-full h-full rounded-2xl border border-rule bg-paper-2 surface-interactive p-3.5 flex flex-col items-center text-center gap-2.5 hover:border-accent/60"
              >
                <div className="w-full py-3 rounded-xl flex items-center justify-center bg-paper group-hover:bg-accent-soft/45 transition-colors duration-200">
                  <QuickPracticeTileArt kind={tile.kind} />
                </div>
                <div className="min-w-0 w-full">
                  <p className="text-sm font-semibold text-ink truncate group-hover:text-accent transition-colors">
                    {tile.title}
                  </p>
                  <p className="text-[11px] text-muted tabular-nums mt-0.5">{tile.meta}</p>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Goal-Oriented Study Plans (7-Day Structured Tracks) */}
      <StudyPlansSection
        store={store}
        onNavigate={onNavigate}
        onJumpToPractice={onJumpToPractice}
        onJumpToReferenceTab={onJumpToReferenceTab}
        onOpenDailyMix={onOpenDailyMix}
      />

      {/* Featured Studios Strip: Mock Exam Simulator & 44-Sound IPA Phonetics Lab */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onJumpToPractice('exam', preferredLevel)}
          className="group rounded-2xl border border-rule bg-paper-2 surface-interactive p-5 text-left flex items-center justify-between gap-4 hover:border-accent/60"
        >
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold text-accent">
              {isTr ? 'IELTS · TOEFL · YDS Deneme Modu' : 'IELTS · TOEFL · YDS Mock Mode'}
            </p>
            <h3 className="font-display text-base sm:text-lg font-bold text-ink group-hover:text-accent transition-colors">
              {isTr ? 'Süreli Sınav Simülatörü' : 'Timed Exam Simulator'}
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              {data.examHistory.length > 0
                ? isTr
                  ? `Son skor: IELTS ${data.examHistory[0].ieltsBand.toFixed(1)} · YDS ${data.examHistory[0].ydsScore}/100 · CEFR ${data.examHistory[0].cefr}`
                  : `Latest: IELTS ${data.examHistory[0].ieltsBand.toFixed(1)} · TOEFL ${data.examHistory[0].toeflScore}/120 · CEFR ${data.examHistory[0].cefr}`
                : isTr
                  ? 'Kelime, dilbilgisi, okuma ve dinleme bölümleriyle anında puan karnesi al.'
                  : 'Test Vocabulary, Grammar, Reading & Listening for an instant band scorecard.'}
            </p>
          </div>
          <span className="shrink-0 w-10 h-10 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center group-hover:bg-accent group-hover:text-accent-ink transition-colors">
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onJumpToReferenceTab('phonetics')}
          className="group rounded-2xl border border-rule bg-paper-2 surface-interactive p-5 text-left flex items-center justify-between gap-4 hover:border-accent/60"
        >
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold text-accent">
              {isTr ? '44 IPA Sesi · Bağlantılı Konuşma · Tekerlemeler' : '44 IPA Sounds · Connected Speech · Twisters'}
            </p>
            <h3 className="font-display text-base sm:text-lg font-bold text-ink group-hover:text-accent transition-colors">
              {isTr ? 'İnteraktif IPA Fonetik Stüdyosu' : 'Interactive IPA Phonetics Lab'}
            </h3>
            <p className="text-xs text-muted leading-relaxed">
              {isTr
                ? 'Ağız-dil ipuçları, gonna/wanna doğal konuşma akışı ve sesli kulak testi.'
                : 'Mouth placement tips, natural speech reductions (gonna/wanna), and ear quiz.'}
            </p>
          </div>
          <span className="shrink-0 w-10 h-10 rounded-xl bg-accent-soft text-accent-soft-ink flex items-center justify-center group-hover:bg-accent group-hover:text-accent-ink transition-colors">
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>
      </section>

      {/* Word of the Day + Recommended Next Steps */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
        {/* Word of the Day — Editorial Lexicon Plate */}
        <div className="lg:col-span-6 relative overflow-hidden rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rule-2">
              <span className="text-xs font-semibold text-accent">
                {t('dash.wordOfDay')}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {levelLabel(wordOfTheDay.level)} · {wordOfTheDay.pos}
              </span>
            </div>

            <div className="flex items-baseline gap-3 flex-wrap pt-0.5">
              <h3 className="font-display text-3xl sm:text-[34px] font-extrabold text-ink tracking-tight leading-none">
                {wordOfTheDay.word}
              </h3>
              <span className="font-mono text-xs sm:text-sm text-muted">
                {wordOfTheDay.ipa}
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed">
              {wordOfTheDay.definition}
            </p>
            <p className="text-sm italic text-muted border-t border-rule-2 pt-3 leading-relaxed">
              “{wordOfTheDay.example}”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setWotdPlaying('normal');
                speakText(`${wordOfTheDay.word}. ${wordOfTheDay.example}`, {
                  rate: 0.92,
                  onEnd: () => setWotdPlaying(null),
                  onError: () => setWotdPlaying(null),
                });
              }}
              className="btn-meadow inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold min-h-[42px]"
            >
              {wotdPlaying === 'normal' ? <AudioWaveBars active /> : <Volume2 className="w-4 h-4" />}
              <span>{t('common.listen')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setWotdPlaying('slow');
                speakText(`${wordOfTheDay.word}. ${wordOfTheDay.example}`, {
                  rate: 0.68,
                  onEnd: () => setWotdPlaying(null),
                  onError: () => setWotdPlaying(null),
                });
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors min-h-[42px] ${
                wotdPlaying === 'slow'
                  ? 'border-accent bg-accent-soft text-accent-soft-ink'
                  : 'border-rule bg-paper text-ink hover:border-accent'
              }`}
            >
              {wotdPlaying === 'slow' ? <AudioWaveBars active className="text-accent" /> : <span className="font-mono text-[11px] text-accent">0.7×</span>}
              <span>{t('dash.listenSlow')}</span>
            </button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() =>
                updateVocabProgress(wordOfTheDay.id, { bookmarked: !wotdBookmarked })
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors min-h-[42px] ${
                wotdBookmarked
                  ? 'border-accent bg-accent-soft text-accent-soft-ink'
                  : 'border-rule bg-paper text-ink hover:border-accent'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={wotdBookmarked ? 'currentColor' : 'none'} />
              <span>{wotdBookmarked ? t('common.saved') : t('dash.saveWord')}</span>
            </motion.button>
            <button
              type="button"
              onClick={() => onNavigate('vocabulary')}
              className="ml-auto text-xs font-bold text-accent hover:underline underline-offset-4 min-h-[36px] px-1"
            >
              {t('dash.allWordsCount', { count: VOCAB_COUNTS.all.toLocaleString() })}
            </button>
          </div>
        </div>

        {/* Recommended Next Steps Tap List */}
        <div className="lg:col-span-6 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 flex flex-col justify-between gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-ink">{t('dash.recommendedNext')}</h2>
            <span className="text-xs text-muted font-mono">
              {t('dash.qsBank', { count: TOTAL_GRAMMAR_QUESTIONS.toLocaleString() })}
            </span>
          </div>

          <div className="divide-y divide-rule-2">
            {focusRadar.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left group min-h-[60px]"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-accent">{item.tag}</p>
                  <p className="text-sm font-bold text-ink group-hover:text-accent transition-colors truncate mt-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted truncate mt-0.5">{item.detail}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted group-hover:text-accent shrink-0 transition-colors">
                  <span>{item.cta}</span>
                  <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Quests, Streak Freeze & Badges */}
      <QuestsAndBadgesSection store={store} />

      {/* 7-Day Activity Bar Chart + CEFR Mastery Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
        {/* 7-Day Activity & 28-Day Heatmap */}
        <div className="lg:col-span-7 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">{t('dash.weeklyActivity')}</h2>
              <p className="text-xs text-muted mt-0.5">{t('dash.weeklyActivitySub')}</p>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={inspectedDay.date}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                className="text-right tabular-nums"
              >
                <p className="font-mono text-xs sm:text-sm font-bold text-ink">
                  {inspectedDay.isToday ? t('common.today') : inspectedDay.date} · {inspectedDay.xp} XP
                </p>
                <p className="text-[11px] text-muted">
                  {t('dash.dayInspectMeta', {
                    min: inspectedDay.minutes,
                    count: inspectedDay.questionsAnswered,
                  })}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative">
            {/* Subtle Daily Goal Reference Line across the 7-day bar area */}
            <div
              aria-hidden="true"
              style={{
                bottom: `${28 + Math.min(92, Math.max(14, Math.round((data.reminder.dailyGoalXp / maxChartXp) * 100))) * 0.92}px`,
              }}
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-accent/35"
            />
            <div className="relative z-10 grid grid-cols-7 gap-2 items-end h-36 pt-2">
              {stats.last7Days.map((day, idx) => {
                const heightPct = day.xp === 0 ? 10 : Math.max(14, Math.round((day.xp / maxChartXp) * 100));
                const goalMet = day.xp >= data.reminder.dailyGoalXp;
                const isSelected = idx === selectedDayIndex;

                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => setSelectedDayIndex(idx)}
                    className="group flex flex-col items-center justify-end h-full gap-1.5 rounded-xl"
                  >
                    <span className="font-mono text-[10px] text-muted tabular-nums">
                      {day.xp > 0 ? day.xp : '·'}
                    </span>
                    <div className="w-full max-w-[36px] h-24 flex items-end rounded-xl bg-paper-3/55 p-0.5 overflow-hidden">
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: 0.48,
                          delay: idx * 0.045,
                          ease: EASE_OUT_EXPO,
                        }}
                        style={{ height: `${heightPct}%`, transformOrigin: 'bottom center' }}
                        className={`w-full rounded-[10px] transition-[opacity,filter] duration-200 ${
                          day.xp === 0
                            ? 'bg-paper-3'
                            : goalMet
                              ? 'chart-bar-met'
                              : 'chart-bar-mid'
                        } ${isSelected ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'}`}
                      />
                    </div>
                    <span className={`text-[11px] transition-colors ${isSelected ? 'text-accent font-bold' : 'text-muted'}`}>
                      {weekdayLabel(day.dayOfWeek)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 28-Day Theme Consistency Grid (Tap-interactive for mobile & desktop) */}
          <div className="pt-4 border-t border-rule-2 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-bold text-ink">{t('dash.last28Days')}</span>
                {selectedHeatmapIdx !== null && stats.last28Days[selectedHeatmapIdx] ? (
                  <span className="font-mono text-[11px] text-accent font-semibold tabular-nums truncate">
                    · {stats.last28Days[selectedHeatmapIdx].isToday ? t('common.today') : stats.last28Days[selectedHeatmapIdx].date}:{' '}
                    {stats.last28Days[selectedHeatmapIdx].xp} XP · {stats.last28Days[selectedHeatmapIdx].minutes} {t('common.min')}
                  </span>
                ) : (
                  <span className="hidden sm:inline text-[11px] text-muted">
                    · {t('dash.tapCellHint')}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-paper-3" />
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-[var(--heat-1)]" />
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-[var(--heat-2)]" />
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-accent" />
                </div>
                <span className="font-mono tabular-nums">{t('dash.goalXp', { xp: data.reminder.dailyGoalXp })}</span>
              </div>
            </div>
            <div className="grid grid-cols-14 sm:grid-cols-28 gap-1.5" role="group" aria-label={t('dash.last28Days')}>
              {stats.last28Days.map((d, idx) => {
                const isPicked = selectedHeatmapIdx === idx;
                return (
                  <button
                    key={d.date}
                    type="button"
                    onClick={() => setSelectedHeatmapIdx((cur) => (cur === idx ? null : idx))}
                    title={`${d.date}: ${d.xp} XP · ${d.minutes} ${t('common.min')}`}
                    aria-label={`${d.date}: ${d.xp} XP, ${d.minutes} ${t('common.min')}`}
                    aria-pressed={isPicked}
                    className={`no-press h-4 sm:h-3.5 rounded-[5px] transition-transform duration-150 hover:scale-125 ${
                      d.level === 0
                        ? 'bg-paper-3'
                        : d.level === 1
                          ? 'bg-[var(--heat-1)]'
                          : d.level === 2
                            ? 'bg-[var(--heat-2)]'
                            : 'bg-accent'
                    } ${
                      isPicked
                        ? 'ring-2 ring-offset-1 ring-accent ring-offset-paper-2 scale-110'
                        : d.isToday
                          ? 'ring-1 ring-offset-1 ring-ink ring-offset-paper-2'
                          : ''
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* CEFR Proficiency Breakdown */}
        <div className="lg:col-span-5 rounded-2xl border border-rule bg-paper-2 surface-card p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">{t('dash.cefrMastery')}</h2>
            <p className="text-xs text-muted mt-0.5">
              {t('dash.cefrMasterySub')}
            </p>
          </div>

          <div className="divide-y divide-rule-2">
            {levelBreakdown.map((tier) => (
              <div key={tier.key} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-bold text-ink">{tier.label}</span>
                    <span className="font-mono text-xs text-muted">{tier.cefr}</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-accent tabular-nums">
                    <AnimatedNumber value={tier.overallPct} format={(v) => `${v}%`} />
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-paper-3 overflow-hidden">
                  <AnimatedProgressFill percent={tier.overallPct} className="bg-accent" />
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted tabular-nums">
                  <span>
                    {t('dash.tierCounts', {
                      wordsDone: tier.wordsMastered,
                      wordsTotal: tier.totalWords,
                      grammarDone: tier.grammarDone,
                      grammarTotal: tier.totalGrammar,
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('grammar', tier.key)}
                    className="font-bold text-accent hover:underline"
                  >
                    {t('common.open')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
