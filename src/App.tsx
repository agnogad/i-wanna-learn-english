import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { Level, NavTab } from './types';
import { useAppStore } from './hooks/useAppStore';
import { I18nProvider } from './i18n';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { VocabularyView } from './components/VocabularyView';
import { GrammarView } from './components/GrammarView';
import { ShadowingView } from './components/ShadowingView';
import { ExercisesView, type DrillType } from './components/ExercisesView';
import { SettingsDrawer } from './components/SettingsDrawer';
import { QuickSearchModal } from './components/QuickSearchModal';
import { PlacementTestModal } from './components/PlacementTestModal';
import { DailyMixModal } from './components/DailyMixModal';
import { MistakeNotebookModal } from './components/MistakeNotebookModal';
import { stopSpeaking } from './utils/speech';

export default function App() {
  const store = useAppStore();
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [visitedCoreTabs, setVisitedCoreTabs] = useState<Record<'dashboard' | 'grammar' | 'vocabulary', boolean>>({
    dashboard: true,
    grammar: false,
    vocabulary: false,
  });
  const [presetLevel, setPresetLevel] = useState<Level | undefined>(undefined);
  const [presetLessonId, setPresetLessonId] = useState<string | undefined>(undefined);
  const [presetGrammarSection, setPresetGrammarSection] = useState<'curriculum' | 'reference'>('curriculum');
  const [presetShadowingId, setPresetShadowingId] = useState<string | undefined>(undefined);
  const [presetDrillType, setPresetDrillType] = useState<DrillType>('listening');
  const [presetListeningVideoId, setPresetListeningVideoId] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [placementOpen, setPlacementOpen] = useState<boolean>(false);
  const [dailyMixOpen, setDailyMixOpen] = useState<boolean>(false);
  const [mistakesOpen, setMistakesOpen] = useState<boolean>(false);

  const activateTab = (tab: NavTab) => {
    if (tab !== activeTab) {
      stopSpeaking();
    }
    if (tab === 'dashboard' || tab === 'grammar' || tab === 'vocabulary') {
      setVisitedCoreTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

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

  const handleNavigate = (tab: NavTab, level?: Level) => {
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
  };

  const handleJumpToGrammar = (lessonId: string) => {
    setPresetLevel(undefined);
    setPresetGrammarSection('curriculum');
    setPresetLessonId(lessonId);
    activateTab('grammar');
  };

  const handleJumpToReference = () => {
    setPresetLevel(undefined);
    setPresetLessonId(undefined);
    setPresetGrammarSection('reference');
    activateTab('grammar');
  };

  const handleJumpToShadowing = (sessionId: string) => {
    setPresetLevel(undefined);
    setPresetShadowingId(sessionId);
    activateTab('shadowing');
  };

  const handleJumpToPractice = (mode: DrillType, level: Level) => {
    setPresetLevel(level);
    setPresetDrillType(mode);
    setPresetListeningVideoId(undefined);
    activateTab('exercises');
  };

  const handleJumpToListening = (videoId: string, level: Level) => {
    setPresetLevel(level);
    setPresetDrillType('listening');
    setPresetListeningVideoId(videoId);
    activateTab('exercises');
  };

  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider
        preference={store.data.uiLanguage ?? 'auto'}
        onChangePreference={store.setUiLanguage}
      >
        <Layout
          activeTab={activeTab}
          onSelectTab={(tab) => handleNavigate(tab)}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          streak={store.stats.streak}
          totalXp={store.stats.totalXp}
          palette={store.data.palette}
          reminderBanner={store.activeReminderBanner}
          onDismissReminder={store.dismissReminderBanner}
          sheetOpen={settingsOpen || placementOpen || dailyMixOpen || mistakesOpen}
        >
          {visitedCoreTabs.dashboard && (
            <div className={activeTab === 'dashboard' ? undefined : 'hidden'}>
              <DashboardView
                store={store}
                onNavigate={handleNavigate}
                onJumpToGrammar={handleJumpToGrammar}
                onJumpToReference={handleJumpToReference}
                onJumpToPractice={handleJumpToPractice}
                onOpenSettings={() => setSettingsOpen(true)}
                onOpenSearch={() => setSearchOpen(true)}
                onOpenPlacement={() => setPlacementOpen(true)}
                onOpenDailyMix={() => setDailyMixOpen(true)}
                onOpenMistakes={() => setMistakesOpen(true)}
              />
            </div>
          )}
          {visitedCoreTabs.vocabulary && (
            <div className={activeTab === 'vocabulary' ? undefined : 'hidden'}>
              <VocabularyView
                store={store}
                initialLevel={presetLevel ?? 'all'}
                isActive={activeTab === 'vocabulary'}
                modalOpen={settingsOpen || searchOpen || placementOpen || dailyMixOpen || mistakesOpen}
              />
            </div>
          )}
          {visitedCoreTabs.grammar && (
            <div className={activeTab === 'grammar' ? undefined : 'hidden'}>
              <GrammarView
                store={store}
                initialLevel={presetLevel ?? 'all'}
                initialLessonId={presetLessonId}
                initialSection={presetGrammarSection}
                isActive={activeTab === 'grammar'}
                modalOpen={settingsOpen || searchOpen || placementOpen || dailyMixOpen || mistakesOpen}
              />
            </div>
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
          onClose={() => setSettingsOpen(false)}
          store={store}
        />

        <QuickSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          customVocab={store.data.customVocab}
          onJumpToGrammar={handleJumpToGrammar}
          onJumpToReference={handleJumpToReference}
          onJumpToShadowing={handleJumpToShadowing}
          onJumpToListening={handleJumpToListening}
          onJumpToPractice={handleJumpToPractice}
          onNavigate={(tab) => handleNavigate(tab)}
        />

        <PlacementTestModal
          open={placementOpen}
          onClose={() => setPlacementOpen(false)}
          store={store}
          onNavigate={handleNavigate}
        />

        <DailyMixModal
          open={dailyMixOpen}
          onClose={() => setDailyMixOpen(false)}
          store={store}
        />

        <MistakeNotebookModal
          open={mistakesOpen}
          onClose={() => setMistakesOpen(false)}
          store={store}
        />
      </I18nProvider>
    </MotionConfig>
  );
}


