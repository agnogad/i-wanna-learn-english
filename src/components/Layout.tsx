import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
  contentTab?: NavTab;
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
  contentTab,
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const desktopLangRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolled(y > 10);
        setShowBackToTop(y > 520);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track committed content tab direction for hardware-composited GPU page glide
  const committedTab = contentTab ?? activeTab;
  const committedTabIndex = NAV_ITEMS.findIndex((item) => item.id === committedTab);
  const prevTabIndexRef = useRef<number>(committedTabIndex);
  const directionRef = useRef<number>(1);
  if (prevTabIndexRef.current !== committedTabIndex) {
    directionRef.current = committedTabIndex > prevTabIndexRef.current ? 1 : -1;
    prevTabIndexRef.current = committedTabIndex;
  }
  const navDirection = directionRef.current;
  const hasMountedRef = useRef<boolean>(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const activeAnimRef = useRef<Animation | null>(null);

  // Native Web Animations API runs transform + opacity strictly on the GPU compositor thread (locked 60/120fps)
  useLayoutEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const el = contentRef.current;
    if (!el || typeof el.animate !== 'function') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    activeAnimRef.current?.cancel();
    el.style.willChange = 'transform, opacity';
    const offset = navDirection * 14;
    const anim = el.animate(
      [
        { opacity: 0.32, transform: `translate3d(${offset}px, 0, 0)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      ],
      {
        duration: 210,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'none',
      }
    );
    activeAnimRef.current = anim;
    const clearHint = () => {
      if (el) el.style.willChange = 'auto';
      if (activeAnimRef.current === anim) activeAnimRef.current = null;
    };
    anim.onfinish = clearHint;
    anim.oncancel = clearHint;

    return () => {
      anim.cancel();
    };
  }, [committedTab, navDirection]);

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

  const headerElevationClass = isScrolled
    ? 'bg-paper-2/94 border-rule shadow-[0_6px_20px_-14px_rgba(15,23,20,0.12)] dark:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.48)]'
    : 'bg-paper/90 border-rule/65';

  return (
    <div className="min-h-screen w-full flex flex-col bg-transparent text-ink-2">
      {/* Mobile Compact App Bar (< md) — 52px inner row + safe-area top */}
      <header
        className={`md:hidden sticky top-0 z-30 w-full pt-safe backdrop-blur-md transform-gpu border-b transition-[background-color,border-color] duration-150 ${headerElevationClass}`}
      >
        <div className="h-[52px] px-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label={`IWLE ${t('nav.home')}`}
            className="inline-flex items-center gap-2 text-ink whitespace-nowrap shrink-0 min-h-[44px] pr-1"
          >
            <IwleLogoMark className="w-6 h-6 shrink-0" palette={palette} />
            <span className="font-display font-semibold text-[17px] tracking-tight leading-none">
              IWLE
            </span>
          </button>

          <div className="flex items-center gap-0.5 shrink-0">
            <div className="inline-flex items-center gap-1.5 pr-1.5 text-[11px] font-mono font-semibold text-ink-2 tabular-nums">
              <span className="inline-flex items-center gap-0.5">
                <Flame className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                {streak}
              </span>
              <span className="text-muted/50" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-0.5">
                <Zap className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                {totalXp}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t('nav.quickSearch')}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-ink-2 hover:text-ink hover:bg-paper-3/70 transition-colors shrink-0"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="relative" ref={mobileLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((cur) => (cur === 'mobile' ? null : 'mobile'))}
                aria-label={t('nav.language')}
                aria-expanded={langMenuOpen === 'mobile'}
                className="h-9 px-2 flex items-center justify-center gap-1 rounded-lg text-[11px] font-mono font-semibold text-ink-2 hover:text-ink hover:bg-paper-3/70 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                <span>{activeLangCode}</span>
              </button>
              <AnimatePresence>
                {langMenuOpen === 'mobile' && renderLangMenu()}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t('nav.openPreferences')}
              className="w-9 h-9 -mr-1 flex items-center justify-center rounded-lg text-ink-2 hover:text-ink hover:bg-paper-3/70 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-accent" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Top Navigation Bar (>= md) — Crisp 60px Architectural Studio Header */}
      <header
        className={`hidden md:block sticky top-0 z-30 w-full h-[60px] backdrop-blur-md transform-gpu border-b transition-[background-color,border-color] duration-150 ${headerElevationClass}`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            aria-label={`IWLE — ${t('nav.home')}`}
            className="group inline-flex items-center gap-2.5 text-ink whitespace-nowrap shrink-0 rounded-lg py-1 hover:text-accent transition-colors"
          >
            <IwleLogoMark className="w-7 h-7 shrink-0" palette={palette} />
            <span className="font-display text-[19px] font-semibold tracking-tight leading-none">
              IWLE
            </span>
            <span className="hidden lg:inline-block w-px h-3.5 bg-rule mx-0.5" aria-hidden="true" />
            <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-[0.12em] text-muted leading-none">
              Studio
            </span>
          </button>

          {/* Zone 2: 5 clean single-line navigation links with precision bottom indicator */}
          <nav
            aria-label="Primary navigation"
            className="min-w-0 h-full flex items-center gap-1 lg:gap-1.5 overflow-x-auto no-scrollbar"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="no-press group relative h-full inline-flex items-center shrink-0"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 rounded-lg text-[13px] lg:text-[13.5px] transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-ink font-semibold'
                        : 'text-muted font-medium group-hover:text-ink group-hover:bg-paper-3/65'
                    }`}
                  >
                    <Icon
                      className={`hidden lg:block w-[15px] h-[15px] shrink-0 transition-colors ${
                        isActive
                          ? 'text-accent stroke-[2.25]'
                          : 'text-muted/85 group-hover:text-ink stroke-[1.85]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{t(item.labelKey)}</span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-active-bar"
                      transition={TAB_SPRING}
                      className="absolute bottom-0 inset-x-2.5 h-[2.5px] rounded-full bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Quiet inline stats & lightweight utility controls */}
          <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
            <div className="hidden xl:inline-flex items-center gap-2 pr-2 text-xs font-mono font-semibold text-ink-2 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <AnimatedNumber value={streak} />
              </span>
              <span className="text-muted/45" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                <AnimatedNumber value={totalXp} /> XP
              </span>
            </div>

            <span className="hidden xl:block w-px h-4 bg-rule" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t('nav.quickSearch')}
              title={`${t('nav.quickLookup')} (⌘K)`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-rule/80 bg-paper-2/75 hover:bg-paper-2 hover:border-accent/50 px-2.5 h-9 text-xs font-medium text-muted hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <kbd className="kbd-cap hidden lg:inline-flex">⌘K</kbd>
            </button>

            <div className="relative" ref={desktopLangRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((cur) => (cur === 'desktop' ? null : 'desktop'))}
                aria-label={t('nav.language')}
                aria-expanded={langMenuOpen === 'desktop'}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 h-9 text-xs font-mono font-semibold text-ink-2 hover:text-ink hover:bg-paper-3/70 transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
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
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-rule/90 bg-paper-2 hover:border-accent/60 px-3 h-9 text-xs font-semibold text-ink transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0 text-accent" aria-hidden="true" />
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

      {/* Content + Footer Wrapper — zero motion overhead on desktop; smooth sheet recession on mobile only */}
      {isMobile ? (
        <motion.div
          animate={sheetOpen ? { scale: 0.972 } : { scale: 1 }}
          transition={SHEET_SPRING}
          style={{ transformOrigin: 'center top' }}
          className="flex-1 flex flex-col w-full overflow-x-clip"
        >
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 md:pt-6 pb-28 md:pb-16 overflow-x-clip">
            <div ref={contentRef}>
              {children}
            </div>
          </main>
        </motion.div>
      ) : (
        <div className="flex-1 flex flex-col w-full overflow-x-clip">
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 md:pt-6 pb-28 md:pb-16 overflow-x-clip">
            <div ref={contentRef}>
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
        </div>
      )}

      {/* Floating Smooth Back-to-Top Button (appears only after scrolling deep down long lists) */}
      <AnimatePresence>
        {showBackToTop && !sheetOpen && (
          <motion.button
            key="back-to-top"
            type="button"
            initial={{ opacity: 0, scale: 0.88, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 10 }}
            transition={SNAPPY_SPRING}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t('nav.backToTop')}
            title={t('nav.backToTop')}
            className="mobile-btt-offset fixed right-4 md:right-6 z-30 w-11 h-11 rounded-full border border-rule bg-paper-2/95 backdrop-blur-sm transform-gpu surface-float text-ink hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Floating Navigation Dock (Crisp architectural studio bar) */}
      <nav
        aria-label="Mobile navigation"
        className="mobile-dock-shell md:hidden fixed inset-x-0 z-40 px-3.5 pointer-events-none"
      >
        <div className="mobile-dock pointer-events-auto mx-auto max-w-[412px] h-[60px] rounded-2xl border border-rule/85 bg-paper-2/95 backdrop-blur-md transform-gpu grid grid-cols-5 items-center p-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                transition={SNAPPY_SPRING}
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`no-press relative h-full flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
                  isActive
                    ? 'text-accent-ink'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-active-pill"
                    transition={TAB_SPRING}
                    className="mobile-dock-pill absolute inset-0 rounded-xl bg-accent"
                  />
                )}
                <Icon
                  className={`relative z-10 w-[17px] h-[17px] shrink-0 transition-transform ${
                    isActive ? 'stroke-[2.2]' : 'stroke-[1.75]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`relative z-10 text-[10px] leading-none tracking-tight whitespace-nowrap ${
                    isActive ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {t(item.mobileLabelKey)}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
