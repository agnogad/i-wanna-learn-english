import React, { useCallback, useEffect, useState, useTransition } from 'react';
import { MotionConfig } from 'motion/react';
import type { Level, NavTab } from './types';
import { useAppStore } from './hooks/useAppStore';
import { I18nProvider } from './i18n';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { VocabularyView } from './components/VocabularyView';
import { GrammarView } from './components/GrammarView';
import type { RefTab } from './components/ReferenceDeskPanel';
import { ShadowingView } from './components/ShadowingView';
import { ExercisesView, type DrillType } from './components/ExercisesView';
import { SettingsDrawer } from './components/SettingsDrawer';
import { QuickSearchModal } from './components/QuickSearchModal';
import { PlacementTestModal } from './components/PlacementTestModal';
import { DailyMixModal } from './components/DailyMixModal';
import { MistakeNotebookModal } from './components/MistakeNotebookModal';
import { stopSpeaking } from './utils/speech';

/**
 * Freezes inactive kept-alive tabs so hidden views never waste main-thread frames
 * reconciling during tab switches or state updates.
 */
const KeepAlivePanel = React.memo<{ active: boolean; children: React.ReactNode }>(
  ({ active, children }) => (
    <div className={active ? undefined : 'hidden'} aria-hidden={!active}>
      {children}
    </div>
  ),
  (prev, next) => !prev.active && !next.active
);

export default function App() {
  const store = useAppStore();
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [navTab, setNavTab] = useState<NavTab>('dashboard');
  const [, startTransition] = useTransition();
  const [visitedCoreTabs, setVisitedCoreTabs] = useState<Record<'dashboard' | 'grammar' | 'vocabulary', boolean>>({
    dashboard: true,
    grammar: false,
    vocabulary: false,
  });
  const [presetLevel, setPresetLevel] = useState<Level | undefined>(undefined);
  const [presetLessonId, setPresetLessonId] = useState<string | undefined>(undefined);
  const [presetGrammarSection, setPresetGrammarSection] = useState<'curriculum' | 'reference'>('curriculum');
  const [presetReferenceTab, setPresetReferenceTab] = useState<RefTab | undefined>(undefined);
  const [presetShadowingId, setPresetShadowingId] = useState<string | undefined>(undefined);
  const [presetDrillType, setPresetDrillType] = useState<DrillType>('listening');
  const [presetListeningVideoId, setPresetListeningVideoId] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [placementOpen, setPlacementOpen] = useState<boolean>(false);
  const [dailyMixOpen, setDailyMixOpen] = useState<boolean>(false);
  const [mistakesOpen, setMistakesOpen] = useState<boolean>(false);

  const activateTab = useCallback((tab: NavTab) => {
    stopSpeaking();
    // Immediately update the navbar indicator on frame 0
    setNavTab(tab);
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    // Keep heavy tab mounts non-blocking so the navbar glide stays locked at 60/120fps
    startTransition(() => {
      if (tab === 'dashboard' || tab === 'grammar' || tab === 'vocabulary') {
        setVisitedCoreTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
      }
      setActiveTab(tab);
    });
  }, []);

  // Global Cmd/Ctrl + K shortcut for offline Quick Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((tab: NavTab, level?: Level) => {
    setPresetLevel(level);
    if (tab !== 'grammar') {
      setPresetLessonId(undefined);
      setPresetGrammarSection('curriculum');
    }
    if (tab !== 'shadowing') setPresetShadowingId(undefined);
    if (tab !== 'exercises') {
      setPresetDrillType('listening');
      setPresetListeningVideoId(undefined);
    }
    activateTab(tab);
  }, [activateTab]);

  const handleJumpToGrammar = useCallback((lessonId: string) => {
    setPresetLevel(undefined);
    setPresetGrammarSection('curriculum');
    setPresetLessonId(lessonId);
    activateTab('grammar');
  }, [activateTab]);

  const handleJumpToReference = useCallback(() => {
    setPresetLevel(undefined);
    setPresetLessonId(undefined);
    setPresetReferenceTab(undefined);
    setPresetGrammarSection('reference');
    activateTab('grammar');
  }, [activateTab]);

  const handleJumpToReferenceTab = useCallback((tab: RefTab) => {
    setPresetLevel(undefined);
    setPresetLessonId(undefined);
    setPresetReferenceTab(tab);
    setPresetGrammarSection('reference');
    activateTab('grammar');
  }, [activateTab]);

  const handleJumpToShadowing = useCallback((sessionId: string) => {
    setPresetLevel(undefined);
    setPresetShadowingId(sessionId);
    activateTab('shadowing');
  }, [activateTab]);

  const handleJumpToPractice = useCallback((mode: DrillType, level: Level) => {
    setPresetLevel(level);
    setPresetDrillType(mode);
    setPresetListeningVideoId(undefined);
    activateTab('exercises');
  }, [activateTab]);

  const handleJumpToListening = useCallback((videoId: string, level: Level) => {
    setPresetLevel(level);
    setPresetDrillType('listening');
    setPresetListeningVideoId(videoId);
    activateTab('exercises');
  }, [activateTab]);

  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openPlacement = useCallback(() => setPlacementOpen(true), []);
  const closePlacement = useCallback(() => setPlacementOpen(false), []);
  const openDailyMix = useCallback(() => setDailyMixOpen(true), []);
  const closeDailyMix = useCallback(() => setDailyMixOpen(false), []);
  const openMistakes = useCallback(() => setMistakesOpen(true), []);
  const closeMistakes = useCallback(() => setMistakesOpen(false), []);
  const handleSelectNavTab = useCallback((tab: NavTab) => handleNavigate(tab), [handleNavigate]);

  const anyModalOpen = settingsOpen || searchOpen || placementOpen || dailyMixOpen || mistakesOpen;
  const anySheetOpen = settingsOpen || placementOpen || dailyMixOpen || mistakesOpen;

  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider
        preference={store.data.uiLanguage ?? 'auto'}
        onChangePreference={store.setUiLanguage}
      >
        <Layout
          activeTab={navTab}
          contentTab={activeTab}
          onSelectTab={handleSelectNavTab}
          onOpenSettings={openSettings}
          onOpenSearch={openSearch}
          streak={store.stats.streak}
          totalXp={store.stats.totalXp}
          palette={store.data.palette}
          reminderBanner={store.activeReminderBanner}
          onDismissReminder={store.dismissReminderBanner}
          sheetOpen={anySheetOpen}
        >
          {visitedCoreTabs.dashboard && (
            <KeepAlivePanel active={activeTab === 'dashboard'}>
              <DashboardView
                store={store}
                onNavigate={handleNavigate}
                onJumpToGrammar={handleJumpToGrammar}
                onJumpToReference={handleJumpToReference}
                onJumpToReferenceTab={handleJumpToReferenceTab}
                onJumpToPractice={handleJumpToPractice}
                onOpenSettings={openSettings}
                onOpenSearch={openSearch}
                onOpenPlacement={openPlacement}
                onOpenDailyMix={openDailyMix}
                onOpenMistakes={openMistakes}
              />
            </KeepAlivePanel>
          )}
          {visitedCoreTabs.vocabulary && (
            <KeepAlivePanel active={activeTab === 'vocabulary'}>
              <VocabularyView
                store={store}
                initialLevel={presetLevel ?? 'all'}
                isActive={activeTab === 'vocabulary'}
                modalOpen={anyModalOpen}
              />
            </KeepAlivePanel>
          )}
          {visitedCoreTabs.grammar && (
            <KeepAlivePanel active={activeTab === 'grammar'}>
              <GrammarView
                store={store}
                initialLevel={presetLevel ?? 'all'}
                initialLessonId={presetLessonId}
                initialSection={presetGrammarSection}
                initialReferenceTab={presetReferenceTab}
                isActive={activeTab === 'grammar'}
                modalOpen={anyModalOpen}
              />
            </KeepAlivePanel>
          )}
          {activeTab === 'shadowing' && (
            <ShadowingView
              store={store}
              initialLevel={presetLevel ?? 'all'}
              initialSessionId={presetShadowingId}
            />
          )}
          {activeTab === 'exercises' && (
            <ExercisesView
              key={`${presetLevel ?? 'default'}-${presetDrillType}-${presetListeningVideoId ?? 'none'}`}
              store={store}
              initialLevel={presetLevel ?? 'beginner'}
              initialDrillType={presetDrillType}
              initialListeningVideoId={presetListeningVideoId}
            />
          )}
        </Layout>

        <SettingsDrawer
          open={settingsOpen}
          onClose={closeSettings}
          store={store}
        />

        <QuickSearchModal
          open={searchOpen}
          onClose={closeSearch}
          customVocab={store.data.customVocab}
          onJumpToGrammar={handleJumpToGrammar}
          onJumpToReference={handleJumpToReference}
          onJumpToShadowing={handleJumpToShadowing}
          onJumpToListening={handleJumpToListening}
          onJumpToPractice={handleJumpToPractice}
          onNavigate={handleSelectNavTab}
        />

        <PlacementTestModal
          open={placementOpen}
          onClose={closePlacement}
          store={store}
          onNavigate={handleNavigate}
        />

        <DailyMixModal
          open={dailyMixOpen}
          onClose={closeDailyMix}
          store={store}
        />

        <MistakeNotebookModal
          open={mistakesOpen}
          onClose={closeMistakes}
          store={store}
        />
      </I18nProvider>
    </MotionConfig>
  );
}


