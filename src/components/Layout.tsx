import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimate } from 'motion/react';
import {
  ArrowUp,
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
  AnimatedNumber,
  EASE_OUT_EXPO,
  NATIVE_SPRING,
  SHEET_SPRING,
  SNAPPY_SPRING,
  TAB_SPRING,
  useIsMobile,
} from './MotionPrimitives';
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
  sheetOpen?: boolean;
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
  sheetOpen = false,
  children,
}) => {
  const isOnline = useOnlineStatus();
  const isMobile = useIsMobile();
  const { lang, preference, detectedLang, setLanguage, t } = useI18n();
  const [langMenuOpen, setLangMenuOpen] = useState<'mobile' | 'desktop' | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const desktopLangRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setShowBackToTop(window.scrollY > 520);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track tab index direction so page transitions glide horizontally like a native mobile/desktop tab pager
  const activeTabIndex = NAV_ITEMS.findIndex((item) => item.id === activeTab);
  const prevTabIndexRef = useRef<number>(activeTabIndex);
  const directionRef = useRef<number>(1);
  if (prevTabIndexRef.current !== activeTabIndex) {
    directionRef.current = activeTabIndex > prevTabIndexRef.current ? 1 : -1;
    prevTabIndexRef.current = activeTabIndex;
  }
  const navDirection = directionRef.current;
  const hasMountedRef = useRef<boolean>(false);
  const [contentScope, animateContent] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (!contentScope.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const controls = animateContent(
      contentScope.current,
      { opacity: [0.76, 1], x: [navDirection * 22, 0] },
      NATIVE_SPRING
    );
    return () => {
      controls.stop();
    };
  }, [activeTab, navDirection, animateContent, contentScope]);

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
    <motion.div
      role="menu"
      aria-label={t('nav.language')}
      initial={{ opacity: 0, scale: 0.94, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -6 }}
      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
      style={{ transformOrigin: 'top right' }}
      className="absolute right-0 mt-2 w-52 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-rule bg-paper-2 surface-float p-1.5 z-50"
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
    </motion.div>
  );

  return (
    <>
    <motion.div
      animate={{
        scale: isMobile && sheetOpen ? 0.972 : 1,
      }}
      transition={SHEET_SPRING}
      style={{ transformOrigin: 'center top' }}
      className="min-h-screen w-full overflow-x-clip flex flex-col bg-transparent text-ink-2"
    >
      {/* Mobile Compact App Bar (< md) — 52px height, keeps total sticky chrome < 14% */}
      <header className="md:hidden sticky top-0 z-30 w-full h-[52px] pt-safe bg-paper/94 backdrop-blur-sm border-b border-rule/70">
        <div className="h-full px-2.5 sm:px-3.5 flex items-center justify-between gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('nav.quickSearch')}
            className="w-10 h-10 sm:w-11 sm:h-11 -ml-0.5 flex items-center justify-center rounded-full text-ink shrink-0"
          >
            <span className="w-9 h-9 rounded-full bg-paper-2 border border-rule surface-card flex items-center justify-center">
              <Search className="w-4 h-4 text-ink" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label={`IWLE ${t('nav.home')}`}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-ink whitespace-nowrap shrink-0 min-h-[44px] px-0.5"
          >
            <IwleLogoMark className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" palette={palette} />
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight leading-none">
              IWLE
            </span>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <div className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-paper-2 border border-rule surface-card px-2 sm:px-2.5 h-9 text-[11px] sm:text-xs font-bold text-ink tabular-nums">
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
                className="h-10 flex items-center justify-center rounded-full text-ink"
              >
                <span className="h-9 px-2 rounded-full bg-paper-2 border border-rule surface-card inline-flex items-center justify-center gap-1 text-[11px] font-mono font-bold text-ink">
                  <Globe className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>{activeLangCode}</span>
                </span>
              </button>
              <AnimatePresence>
                {langMenuOpen === 'mobile' && renderLangMenu()}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t('nav.openPreferences')}
              className="w-10 h-10 -mr-0.5 flex items-center justify-center rounded-full text-ink"
            >
              <span className="w-9 h-9 rounded-full bg-paper-2 border border-rule surface-card flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4 text-ink" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Top Navigation Bar (>= md) — Clean 3-Zone Contract */}
      <header className="hidden md:block sticky top-0 z-30 w-full h-[66px] border-b border-rule/80 bg-paper/94 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 lg:px-8 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Bespoke Sprout Brand Mark */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label={`IWLE — ${t('nav.home')}`}
            className="group inline-flex items-center gap-2 lg:gap-2.5 text-ink whitespace-nowrap shrink-0 rounded-xl py-1 hover:text-accent transition-colors"
          >
            <IwleLogoMark className="w-8 h-8 lg:w-9 lg:h-9 shrink-0 shadow-xs group-hover:scale-105 transition-transform" palette={palette} />
            <span className="font-display text-xl lg:text-[22px] font-extrabold tracking-tight leading-none">
              IWLE
            </span>
          </button>

          {/* Zone 2: 5 clean single-line nav links with animated shared layoutId pill */}
          <nav aria-label="Primary navigation" className="min-w-0 flex items-center gap-0.5 lg:gap-1 rounded-full bg-paper-2/75 border border-rule/80 p-1 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`no-press relative inline-flex items-center px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-accent-soft-ink font-bold'
                      : 'text-muted font-semibold hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-active-pill"
                      transition={TAB_SPRING}
                      className="absolute inset-0 rounded-full bg-accent-soft border border-accent/20 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{t(item.labelKey)}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Quick Lookup + Live Streak/XP + Language + Preferences */}
          <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t('nav.quickSearch')}
              title={`${t('nav.quickLookup')} (⌘K)`}
              className="surface-card inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 px-2.5 lg:px-3 py-2 text-xs font-semibold text-ink-2 hover:text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px] min-w-[40px]"
            >
              <Search className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <kbd className="kbd-cap hidden lg:inline-flex">⌘K</kbd>
            </button>

            <div className="hidden xl:inline-flex items-center gap-2.5 rounded-full bg-paper-2 border border-rule surface-card px-3.5 h-10 text-xs font-bold text-ink tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" aria-hidden="true" />
                <AnimatedNumber value={streak} />
              </span>
              <span className="w-px h-3.5 bg-rule" aria-hidden="true" />
              <span className="inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                <AnimatedNumber value={totalXp} /> XP
              </span>
            </div>

            <div className="relative" ref={desktopLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((cur) => (cur === 'desktop' ? null : 'desktop'))}
                aria-label={t('nav.language')}
                aria-expanded={langMenuOpen === 'desktop'}
                className="surface-card inline-flex items-center justify-center gap-1.5 rounded-full border border-rule bg-paper-2 px-2.5 lg:px-3 py-2 text-xs font-mono font-bold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Globe className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                <span>{activeLangCode}</span>
              </button>
              <AnimatePresence>
                {langMenuOpen === 'desktop' && renderLangMenu()}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t('nav.openPreferences')}
              className="surface-card inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 px-2.5 lg:px-4 py-2 text-sm font-semibold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px] min-w-[40px]"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="hidden lg:inline">{t('nav.preferences')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-intrusive offline indicator */}
      <AnimatePresence initial={false}>
        {!isOnline && (
          <motion.div
            key="offline-banner"
            role="status"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-b border-rule bg-warn-soft text-xs text-warn-ink"
          >
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2">
              <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('nav.offlineBanner')}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Daily Reminder Toast */}
      <AnimatePresence initial={false}>
        {reminderBanner && (
          <motion.div
            key="reminder-banner"
            role="status"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-b border-rule bg-accent-soft text-sm text-accent-soft-ink"
          >
            <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Canvas — GPU spring-driven directional glide WITHOUT unmounting kept-alive tabs */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 md:pt-8 pb-28 md:pb-16 overflow-x-clip">
        <div ref={contentScope}>
          {children}
        </div>
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-rule/80 py-6 bg-paper-2/75">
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
    </motion.div>

      {/* Floating Smooth Back-to-Top Button (appears only after scrolling deep down long lists) */}
      <AnimatePresence>
        {showBackToTop && !sheetOpen && (
          <motion.button
            key="back-to-top"
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={SNAPPY_SPRING}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t('nav.backToTop')}
            title={t('nav.backToTop')}
            className="fixed right-4 bottom-[86px] md:bottom-6 md:right-6 z-30 w-11 h-11 rounded-full border border-rule bg-paper-2/95 backdrop-blur-md surface-float text-ink hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Floating Rounded Bottom Navigation Dock (Thumb Zone, 60px high) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-2.5 pt-1 pointer-events-none pb-safe"
      >
        <div className="mobile-dock pointer-events-auto mx-auto max-w-md h-[60px] rounded-[28px] border border-rule bg-paper-2/96 backdrop-blur-md surface-float grid grid-cols-5 items-center px-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.9 }}
                transition={SNAPPY_SPRING}
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`no-press relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-[22px] transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active-pill"
                    transition={TAB_SPRING}
                    className="absolute inset-0 rounded-[22px] bg-accent-soft/90 border border-accent/20 shadow-xs"
                  />
                )}
                <motion.span
                  animate={{ y: isActive ? -1.5 : 0, scale: isActive ? 1.1 : 1 }}
                  transition={TAB_SPRING}
                  className="relative z-10"
                >
                  <Icon
                    className={`w-[20px] h-[20px] ${
                      isActive ? 'stroke-[2.5]' : 'stroke-[1.9]'
                    }`}
                    aria-hidden="true"
                  />
                </motion.span>
                <span
                  className={`relative z-10 text-[10px] leading-none tracking-tight ${
                    isActive ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {t(item.mobileLabelKey)}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
