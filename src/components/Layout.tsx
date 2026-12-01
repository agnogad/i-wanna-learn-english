import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BookOpen,
  Check,
  Compass,
  Dumbbell,
  Flame,
  Globe,
  Headphones,
  Home,
  Search,
  SlidersHorizontal,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import type { ColorPalette, NavTab } from '../types';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { IwleLogoMark } from './IwleIllustrations';
import {
  getLanguageNativeName,
  SUPPORTED_LANGUAGES,
  useI18n,
} from '../i18n';
import type { TranslationKey } from '../i18n/translations';

interface LayoutProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSettings: () => void;
  onOpenSearch: () => void;
  streak: number;
  totalXp: number;
  palette: ColorPalette;
  reminderBanner: string | null;
  onDismissReminder: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: NavTab;
  labelKey: TranslationKey;
  mobileLabelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', labelKey: 'nav.home', mobileLabelKey: 'nav.homeMobile', icon: Home },
  { id: 'grammar', labelKey: 'nav.path', mobileLabelKey: 'nav.pathMobile', icon: Compass },
  { id: 'vocabulary', labelKey: 'nav.vocab', mobileLabelKey: 'nav.vocabMobile', icon: BookOpen },
  { id: 'exercises', labelKey: 'nav.practice', mobileLabelKey: 'nav.practiceMobile', icon: Dumbbell },
  { id: 'shadowing', labelKey: 'nav.shadowing', mobileLabelKey: 'nav.shadowingMobile', icon: Headphones },
];

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
  onOpenSearch,
  streak,
  totalXp,
  palette,
  reminderBanner,
  onDismissReminder,
  children,
}) => {
  const isOnline = useOnlineStatus();
  const { lang, preference, detectedLang, setLanguage, t } = useI18n();
  const [langMenuOpen, setLangMenuOpen] = useState<'mobile' | 'desktop' | null>(null);
  const desktopLangRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        desktopLangRef.current?.contains(target) ||
        mobileLangRef.current?.contains(target)
      ) {
        return;
      }
      setLangMenuOpen(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(null);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [langMenuOpen]);

  const activeLangCode = lang.toUpperCase();

  const renderLangMenu = () => (
    <div
      role="menu"
      aria-label={t('nav.language')}
      className="absolute right-0 mt-2 w-52 rounded-2xl border border-rule bg-paper-2 surface-float p-1.5 z-50 t-reveal"
    >
      <button
        type="button"
        role="menuitemradio"
        aria-checked={preference === 'auto'}
        onClick={() => {
          setLanguage('auto');
          setLangMenuOpen(null);
        }}
        className={`w-full rounded-xl px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors min-h-[38px] ${
          preference === 'auto'
            ? 'bg-accent-soft text-accent-soft-ink font-bold'
            : 'text-ink hover:bg-paper'
        }`}
      >
        <div className="min-w-0">
          <p className="truncate">{t('nav.languageAuto')}</p>
          <p className="text-[10px] text-muted font-normal truncate">
            {t('nav.languageDetected', { lang: getLanguageNativeName(detectedLang) })}
          </p>
        </div>
        {preference === 'auto' && <Check className="w-3.5 h-3.5 text-accent shrink-0" />}
      </button>

      <div className="my-1 border-t border-rule/70" />

      {SUPPORTED_LANGUAGES.map((item) => {
        const isSelected = preference === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="menuitemradio"
            aria-checked={isSelected}
            onClick={() => {
              setLanguage(item.id);
              setLangMenuOpen(null);
            }}
            className={`w-full rounded-xl px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors min-h-[36px] ${
              isSelected
                ? 'bg-accent-soft text-accent-soft-ink font-bold'
                : 'text-ink hover:bg-paper'
            }`}
          >
            <span className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-muted w-5">
                {item.code}
              </span>
              <span>{item.nativeLabel}</span>
            </span>
            {isSelected && <Check className="w-3.5 h-3.5 text-accent shrink-0" />}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-ink-2 transition-colors duration-150">
      {/* Mobile Compact App Bar (< md) — 52px height, keeps total sticky chrome < 14% */}
      <header className="md:hidden sticky top-0 z-30 h-[52px] pt-safe bg-paper/82 backdrop-blur-lg border-b border-rule/60">
        <div className="h-full px-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('nav.quickSearch')}
            className="w-11 h-11 -ml-1 flex items-center justify-center rounded-full text-ink"
          >
            <span className="w-9 h-9 rounded-full bg-paper-2 border border-rule surface-card flex items-center justify-center">
              <Search className="w-4 h-4 text-ink" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label={`IWLE ${t('nav.home')}`}
            className="inline-flex items-center gap-2 text-ink whitespace-nowrap shrink-0 min-h-[44px] px-1"
          >
            <IwleLogoMark className="w-7 h-7 shrink-0" palette={palette} />
            <span className="font-display font-extrabold text-lg tracking-tight leading-none">
              IWLE
            </span>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 border border-rule surface-card px-2.5 h-9 text-xs font-bold text-ink tabular-nums">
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

            <div className="relative" ref={mobileLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((cur) => (cur === 'mobile' ? null : 'mobile'))}
                aria-label={t('nav.language')}
                aria-expanded={langMenuOpen === 'mobile'}
                className="w-10 h-11 flex items-center justify-center rounded-full text-ink"
              >
                <span className="h-9 px-2 rounded-full bg-paper-2 border border-rule surface-card inline-flex items-center justify-center gap-1 text-[11px] font-mono font-bold text-ink">
                  <Globe className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>{activeLangCode}</span>
                </span>
              </button>
              {langMenuOpen === 'mobile' && renderLangMenu()}
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t('nav.openPreferences')}
              className="w-10 h-11 -mr-1 flex items-center justify-center rounded-full text-ink"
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
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Bespoke Sprout Brand Mark */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label={`IWLE — ${t('nav.home')}`}
            className="group inline-flex items-center gap-2.5 text-ink whitespace-nowrap shrink-0 rounded-xl py-1 hover:text-accent transition-colors"
          >
            <IwleLogoMark className="w-9 h-9 shrink-0 shadow-xs group-hover:scale-105 transition-transform" palette={palette} />
            <span className="font-display text-[22px] font-extrabold tracking-tight leading-none">
              IWLE
            </span>
          </button>

          {/* Zone 2: 5 clean single-line nav links with soft active pill */}
          <nav aria-label="Primary navigation" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`no-press relative inline-flex items-center px-3.5 py-2 rounded-full text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-accent-soft text-accent-soft-ink font-bold'
                      : 'text-muted font-semibold hover:text-ink hover:bg-paper-2/75'
                  }`}
                >
                  <span>{t(item.labelKey)}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Crisp live Streak/XP pill + Language Switcher + Preferences */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden xl:inline-flex items-center gap-2.5 rounded-full bg-paper-2 border border-rule surface-card px-3.5 h-10 text-xs font-bold text-ink tabular-nums">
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

            <div className="relative" ref={desktopLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((cur) => (cur === 'desktop' ? null : 'desktop'))}
                aria-label={t('nav.language')}
                aria-expanded={langMenuOpen === 'desktop'}
                className="surface-card inline-flex items-center justify-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3 py-2 text-xs font-mono font-bold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Globe className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                <span>{activeLangCode}</span>
              </button>
              {langMenuOpen === 'desktop' && renderLangMenu()}
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t('nav.openPreferences')}
              className="surface-card inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 px-4 py-2 text-sm font-semibold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{t('nav.preferences')}</span>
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
            <span>{t('nav.offlineBanner')}</span>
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
              aria-label={t('nav.dismissReminder')}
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
            <IwleLogoMark className="w-6 h-6 shrink-0" palette={palette} />
            <span className="font-display font-bold text-sm text-ink">IWLE</span>
            <span aria-hidden="true">·</span>
            <span>{t('nav.footerTagline')}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 font-semibold text-ink-2 hover:text-accent transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span>{t('nav.quickLookup')}</span>
              <kbd className="kbd-cap">⌘K</kbd>
            </button>
            <span aria-hidden="true">·</span>
            <span>{t('nav.footerLocal')}</span>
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
                  {t(item.mobileLabelKey)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
