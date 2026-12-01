import React from 'react';
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  Headphones,
  Layers,
  Search,
  SlidersHorizontal,
  WifiOff,
  Bell,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface LayoutProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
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
  { id: 'dashboard', label: 'Overview', mobileLabel: 'Overview', icon: BarChart3 },
  { id: 'vocabulary', label: 'Vocabulary', mobileLabel: 'Vocab', icon: BookOpen },
  { id: 'grammar', label: 'Grammar', mobileLabel: 'Grammar', icon: GraduationCap },
  { id: 'shadowing', label: 'Shadowing', mobileLabel: 'Shadow', icon: Headphones },
  { id: 'exercises', label: 'Practice', mobileLabel: 'Practice', icon: Layers },
];

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
  onOpenSearch,
  reminderBanner,
  onDismissReminder,
  children,
}) => {
  const isOnline = useOnlineStatus();

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink-2 transition-colors duration-150">
      {/* Top Navigation Bar — Strict 3-Zone Contract on Desktop, Compact 56px on Mobile */}
      <header className="sticky top-0 z-30 h-14 md:h-16 border-b border-rule bg-paper/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Geometric Brand Monogram + Literary Serif Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label="IWLE — I Wanna Learn English home"
            className="group inline-flex items-center gap-2.5 text-ink whitespace-nowrap shrink-0 rounded-md py-1 hover:text-accent transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-150 group-hover:scale-[1.04]"
            >
              <path
                d="M4.5 5.75C4.5 4.78 5.28 4 6.25 4H11.5V19.5H6.25C5.28 19.5 4.5 18.72 4.5 17.75V5.75Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M19.5 5.75C19.5 4.78 18.72 4 17.75 4H12.5V19.5H17.75C18.72 19.5 19.5 18.72 19.5 17.75V5.75Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M14.75 4V10.75L16.25 9.6L17.75 10.75V4"
                stroke="var(--color-accent)"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display italic text-[22px] font-semibold tracking-tight leading-none">
              IWLE
            </span>
            <span
              aria-hidden="true"
              className="hidden xl:inline-block h-3.5 w-px bg-rule"
            />
            <span className="hidden xl:inline-block text-[11px] font-medium text-muted tracking-[0.01em] leading-none">
              I Wanna Learn English
            </span>
          </button>

          {/* Zone 2: 5 clean single-line text nav links flush-aligned to bottom rule */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center h-full gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`no-press relative h-full inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-ink font-semibold'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single crisp primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open preferences"
              className="surface-card inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 sm:px-4 py-2 text-xs md:text-sm font-semibold text-ink hover:border-ink/45 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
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
              Offline mode active — vocabulary, grammar lessons, interactive drills, and local voice synthesis remain fully available.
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
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <Bell className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <p className="truncate sm:whitespace-normal font-medium">{reminderBanner}</p>
            </div>
            <button
              type="button"
              onClick={onDismissReminder}
              aria-label="Dismiss reminder"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-md hover:bg-paper/40 shrink-0 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 pb-24 md:pb-16">
        <div key={activeTab} className="view-enter">
          {children}
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="hidden md:block border-t border-rule py-6 bg-paper/75">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-4 text-xs text-muted">
          <div className="flex items-center gap-3">
            <span className="font-display italic text-sm font-semibold text-ink">IWLE</span>
            <span aria-hidden="true">·</span>
            <span>I Wanna Learn English — Local-first reference & practice studio</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 font-medium text-ink-2 hover:text-accent transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span>Quick Lookup</span>
              <kbd className="kbd-cap">⌘K</kbd>
            </button>
            <span aria-hidden="true">·</span>
            <span>Browser storage only · No account required</span>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Bar (Thumb Zone, compact <= 60px) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-rule bg-paper/95 backdrop-blur-md pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-3 h-[2px] bg-accent transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-tight leading-none">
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
