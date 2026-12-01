import { useEffect, useState } from 'react';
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

export default function App() {
  const store = useAppStore();
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [presetLevel, setPresetLevel] = useState<Level | undefined>(undefined);
  const [presetLessonId, setPresetLessonId] = useState<string | undefined>(undefined);
  const [presetGrammarSection, setPresetGrammarSection] = useState<'curriculum' | 'reference'>('curriculum');
  const [presetShadowingId, setPresetShadowingId] = useState<string | undefined>(undefined);
  const [presetDrillType, setPresetDrillType] = useState<DrillType>('listening');
  const [presetListeningVideoId, setPresetListeningVideoId] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [placementOpen, setPlacementOpen] = useState<boolean>(false);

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
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToGrammar = (lessonId: string) => {
    setPresetLevel(undefined);
    setPresetGrammarSection('curriculum');
    setPresetLessonId(lessonId);
    setActiveTab('grammar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToReference = () => {
    setPresetLevel(undefined);
    setPresetLessonId(undefined);
    setPresetGrammarSection('reference');
    setActiveTab('grammar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToShadowing = (sessionId: string) => {
    setPresetLevel(undefined);
    setPresetShadowingId(sessionId);
    setActiveTab('shadowing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToPractice = (mode: DrillType, level: Level) => {
    setPresetLevel(level);
    setPresetDrillType(mode);
    setPresetListeningVideoId(undefined);
    setActiveTab('exercises');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToListening = (videoId: string, level: Level) => {
    setPresetLevel(level);
    setPresetDrillType('listening');
    setPresetListeningVideoId(videoId);
    setActiveTab('exercises');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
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
      >
        {activeTab === 'dashboard' && (
          <DashboardView
            store={store}
            onNavigate={handleNavigate}
            onJumpToGrammar={handleJumpToGrammar}
            onJumpToReference={handleJumpToReference}
            onJumpToPractice={handleJumpToPractice}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenPlacement={() => setPlacementOpen(true)}
          />
        )}
        {activeTab === 'vocabulary' && (
          <VocabularyView store={store} initialLevel={presetLevel ?? 'all'} />
        )}
        {activeTab === 'grammar' && (
          <GrammarView
            store={store}
            initialLevel={presetLevel ?? 'all'}
            initialLessonId={presetLessonId}
            initialSection={presetGrammarSection}
          />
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
    </I18nProvider>
  );
}


