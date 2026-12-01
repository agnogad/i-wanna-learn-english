import React from 'react';
import {
  Bell,
  BookOpen,
  Compass,
  Dumbbell,
  Flame,
  Headphones,
  Home,
  Search,
  SlidersHorizontal,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import type { NavTab } from '../types';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { IwleLogoMark } from './IwleIllustrations';

interface LayoutProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  streak: number;
  totalXp: number;
  reminderBanner: string | null;
  onDismissReminder: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Home', mobileLabel: 'Home', icon: Home },
  { id: 'grammar', label: 'Learning Path', mobileLabel: 'Path', icon: Compass },
  { id: 'vocabulary', label: 'Vocabulary', mobileLabel: 'Vocab', icon: BookOpen },
  { id: 'exercises', label: 'Practice', mobileLabel: 'Practice', icon: Dumbbell },
  { id: 'shadowing', label: 'Shadowing', mobileLabel: 'Speak', icon: Headphones },
];

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
  onOpenSearch,
  streak,
  totalXp,
  reminderBanner,
  onDismissReminder,
  children,
}) => {
  const isOnline = useOnlineStatus();

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-ink-2 transition-colors duration-150">
      {/* Mobile Compact App Bar (< md) — 52px height, keeps total sticky chrome < 14% */}
      <header className="md:hidden sticky top-0 z-30 h-[52px] pt-safe bg-paper/82 backdrop-blur-lg border-b border-rule/60">
        <div className="h-full px-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Quick search"
            className="w-11 h-11 -ml-1 flex items-center justify-center rounded-full text-ink"
          >
            <span className="w-9 h-9 rounded-full bg-paper-2 border border-rule surface-card flex items-center justify-center">
              <Search className="w-4 h-4 text-ink" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label="IWLE Home"
            className="inline-flex items-center gap-2 text-ink whitespace-nowrap shrink-0 min-h-[44px] px-1"
          >
            <IwleLogoMark className="w-7 h-7 shrink-0" />
            <span className="font-display font-extrabold text-lg tracking-tight leading-none">
              IWLE
            </span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-paper-2 border border-rule surface-card px-2.5 h-9 text-xs font-bold text-ink tabular-nums">
              <span className="inline-flex items-center gap-0.5">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" aria-hidden="true" />
                {streak}
              </span>
              <span className="w-px h-3 bg-rule" aria-hidden="true" />
              <span className="inline-flex items-center gap-0.5">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                {totalXp}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open preferences"
              className="w-11 h-11 -mr-1 flex items-center justify-center rounded-full text-ink"
            >
              <span className="w-9 h-9 rounded-full bg-paper-2 border border-rule surface-card flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4 text-ink" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Top Navigation Bar (>= md) — Clean 3-Zone Contract */}
      <header className="hidden md:block sticky top-0 z-30 h-[66px] border-b border-rule/80 bg-paper/82 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Bespoke Sprout Brand Mark */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label="IWLE — I Wanna Learn English home"
            className="group inline-flex items-center gap-2.5 text-ink whitespace-nowrap shrink-0 rounded-xl py-1 hover:text-accent transition-colors"
          >
            <IwleLogoMark className="w-9 h-9 shrink-0 shadow-xs group-hover:scale-105 transition-transform" />
            <span className="font-display text-[22px] font-extrabold tracking-tight leading-none">
              IWLE
            </span>
          </button>

          {/* Zone 2: 5 clean single-line nav links with soft active meadow pill */}
          <nav aria-label="Primary navigation" className="flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`no-press relative inline-flex items-center px-4 py-2 rounded-full text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-accent-soft text-accent-soft-ink font-bold'
                      : 'text-muted font-semibold hover:text-ink hover:bg-paper-2/75'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Crisp live Streak/XP pill + Preferences */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden lg:inline-flex items-center gap-2.5 rounded-full bg-paper-2 border border-rule surface-card px-3.5 h-10 text-xs font-bold text-ink tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" aria-hidden="true" />
                {streak}
              </span>
              <span className="w-px h-3.5 bg-rule" aria-hidden="true" />
              <span className="inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                {totalXp.toLocaleString()} XP
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open preferences"
              className="surface-card inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 px-4 py-2 text-sm font-semibold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0 text-accent" aria-hidden="true" />
              <span>Preferences</span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-intrusive offline indicator */}
      {!isOnline && (
        <div
          role="status"
          className="border-b border-rule bg-warn-soft px-4 py-2 text-xs text-warn-ink t-reveal"
        >
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Offline mode active — vocabulary, learning path, drills, and local voice synthesis remain fully available.
            </span>
          </div>
        </div>
      )}

      {/* Active Daily Reminder Toast */}
      {reminderBanner && (
        <div
          role="status"
          className="border-b border-rule bg-accent-soft px-4 py-2.5 text-sm text-accent-soft-ink t-reveal"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Bell className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <p className="truncate sm:whitespace-normal font-medium">{reminderBanner}</p>
            </div>
            <button
              type="button"
              onClick={onDismissReminder}
              aria-label="Dismiss reminder"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-paper/40 shrink-0 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 md:pt-8 pb-28 md:pb-16">
        <div key={activeTab} className="view-enter">
          {children}
        </div>
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-rule/80 py-6 bg-paper-2/65 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-4 text-xs text-muted">
          <div className="flex items-center gap-2.5">
            <IwleLogoMark className="w-6 h-6 shrink-0" />
            <span className="font-display font-bold text-sm text-ink">IWLE</span>
            <span aria-hidden="true">·</span>
            <span>I Wanna Learn English — Offline-first English fluency studio</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 font-semibold text-ink-2 hover:text-accent transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span>Quick Lookup</span>
              <kbd className="kbd-cap">⌘K</kbd>
            </button>
            <span aria-hidden="true">·</span>
            <span>Local storage only · Zero account required</span>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Rounded Bottom Navigation Dock (Thumb Zone, 60px high) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-2.5 pt-1 pointer-events-none pb-safe"
      >
        <div className="pointer-events-auto mx-auto max-w-md h-[60px] rounded-[28px] border border-rule bg-paper-2/95 backdrop-blur-xl surface-float grid grid-cols-5 items-center px-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-[22px] transition-all ${
                  isActive
                    ? 'text-accent bg-accent-soft/85 shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Icon
                  className={`w-[20px] h-[20px] transition-transform ${
                    isActive ? 'scale-105 stroke-[2.5]' : 'stroke-[1.9]'
                  }`}
                  aria-hidden="true"
                />
                <span className={`text-[10px] leading-none tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
