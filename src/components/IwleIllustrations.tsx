import React from 'react';
import type { ColorPalette, UiStyle } from '../types';

/**
 * IWLE Architectural Brand Marks, Palette Swatches & Editorial Glyphs.
 * Refined, mature, adult-ready visual language across all 6 color palettes and 5 UI styles.
 */

const LOGO_COLORS: Record<
  ColorPalette,
  { bg: string; border: string; accent: string; ink: string }
> = {
  meadow: { bg: '#192d24', border: '#2e5042', accent: '#6bc79c', ink: '#f6f7f5' },
  ocean: { bg: '#162838', border: '#2b4a66', accent: '#75b7e0', ink: '#f5f7f9' },
  sakura: { bg: '#311b26', border: '#553042', accent: '#e39cb7', ink: '#f9f6f7' },
  sunset: { bg: '#332016', border: '#573827', accent: '#e7a178', ink: '#f9f7f4' },
  cosmic: { bg: '#1f1b36', border: '#38315f', accent: '#a89de3', ink: '#f6f6f9' },
  monochrome: { bg: '#18181b', border: '#3f3f46', accent: '#d4d4d8', ink: '#fafafa' },
};

/* ============================================================================
 * BRAND MONOGRAM MARK (Refined Architectural Bookplate & Serif Column)
 * ============================================================================ */
export const IwleLogoMark: React.FC<{ className?: string; palette?: ColorPalette }> = ({
  className = 'w-8 h-8',
  palette = 'meadow',
}) => {
  const c = LOGO_COLORS[palette] ?? LOGO_COLORS.meadow;
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural Square Crest */}
      <rect x="2" y="2" width="36" height="36" rx="9" fill={c.bg} stroke={c.border} strokeWidth="1.25" />
      {/* Subtle inner framing line */}
      <rect
        x="5.5"
        y="5.5"
        width="29"
        height="29"
        rx="6"
        stroke={c.ink}
        strokeOpacity="0.14"
        strokeWidth="0.9"
      />
      {/* Open Folio Book Silhouette */}
      <path
        d="M11 26.5C14 25.3 17.2 25.3 20 26.8C22.8 25.3 26 25.3 29 26.5V14.5C26 13.3 22.8 13.3 20 14.8C17.2 13.3 14 13.3 11 14.5V26.5Z"
        stroke={c.ink}
        strokeOpacity="0.88"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Center Spine & Editorial Accent Bookmark */}
      <path d="M20 14.8V26.8" stroke={c.ink} strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M23.5 13.9V19.6L25.25 18.2L27 19.6V14.1"
        fill={c.accent}
      />
    </svg>
  );
};

/* ============================================================================
 * ARCHITECTURAL PALETTE SWATCH CARD (Replaces cartoon mascots in Theme Pickers)
 * ============================================================================ */
export const PaletteSwatchGraphic: React.FC<{
  surfaceSwatch: string;
  swatchSoft: string;
  swatch: string;
  heroSwatch: string;
  className?: string;
}> = ({ surfaceSwatch, swatchSoft, swatch, heroSwatch, className = 'w-full h-11' }) => (
  <svg viewBox="0 0 96 42" fill="none" aria-hidden="true" className={className}>
    <rect x="1" y="1" width="94" height="40" rx="8" fill={surfaceSwatch} stroke="#000000" strokeOpacity="0.09" strokeWidth="1" />
    {/* Deep Hero Header Chip */}
    <rect x="7" y="7" width="38" height="28" rx="5" fill={heroSwatch} />
    <rect x="12" y="13" width="18" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.85" />
    <rect x="12" y="19" width="12" height="2" rx="1" fill="#FFFFFF" fillOpacity="0.4" />
    <rect x="12" y="26" width="16" height="4.5" rx="2.25" fill={swatch} />
    {/* Tonal Surface & Accent Swatches */}
    <rect x="50" y="7" width="39" height="12" rx="4" fill={swatchSoft} />
    <rect x="55" y="11.5" width="18" height="3" rx="1.5" fill={swatch} fillOpacity="0.85" />
    <rect x="50" y="23" width="18" height="12" rx="4" fill="#FFFFFF" stroke="#000000" strokeOpacity="0.08" strokeWidth="1" />
    <circle cx="59" cy="29" r="3" fill={swatch} />
    <rect x="71" y="23" width="18" height="12" rx="4" fill={swatch} />
  </svg>
);

/* ============================================================================
 * REFINED QUICK PRACTICE ARCHITECTURAL GLYPHS
 * ============================================================================ */
export const QuickPracticeTileArt: React.FC<{
  kind: 'vocab' | 'shadowing' | 'dialogue' | 'reading' | 'builder' | 'writing' | 'listening';
}> = ({ kind }) => {
  switch (kind) {
    case 'listening':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <rect x="8" y="8" width="38" height="28" rx="6" fill="var(--color-accent)" fillOpacity="0.1" stroke="var(--color-accent)" strokeWidth="1.6" />
          <path d="M23.5 17L33 22L23.5 27V17Z" fill="var(--color-accent)" />
          <circle cx="46" cy="32" r="8.5" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.5" />
          <path d="M43 32V30.8C43 29.1 44.3 27.8 46 27.8C47.7 27.8 49 29.1 49 30.8V32" stroke="var(--color-ink-2)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="42" y="31.5" width="2" height="3.5" rx="1" fill="var(--color-ink-2)" />
          <rect x="48" y="31.5" width="2" height="3.5" rx="1" fill="var(--color-ink-2)" />
        </svg>
      );
    case 'vocab':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <rect x="10" y="12" width="28" height="28" rx="6" fill="var(--color-paper-2)" stroke="var(--color-rule)" strokeWidth="1.5" />
          <rect x="24" y="7" width="30" height="30" rx="6" fill="var(--color-accent)" fillOpacity="0.1" stroke="var(--color-accent)" strokeWidth="1.6" />
          <text
            x="30"
            y="26.5"
            fill="var(--color-accent)"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="-apple-system, BlinkMacSystemFont, SF Pro Display, Inter, sans-serif"
          >
            Aa
          </text>
        </svg>
      );
    case 'shadowing':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <path d="M16 28V22.5C16 14.5 23.2 8.5 32 8.5C40.8 8.5 48 14.5 48 22.5V28" stroke="var(--color-ink-2)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="12" y="24" width="7" height="14" rx="3.5" fill="var(--color-accent)" fillOpacity="0.14" stroke="var(--color-accent)" strokeWidth="1.6" />
          <rect x="45" y="24" width="7" height="14" rx="3.5" fill="var(--color-accent)" fillOpacity="0.14" stroke="var(--color-accent)" strokeWidth="1.6" />
          <path d="M26 28V34M32 24.5V37.5M38 28V34" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'dialogue':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <rect x="8" y="8" width="32" height="20" rx="6" fill="var(--color-accent)" fillOpacity="0.1" stroke="var(--color-accent)" strokeWidth="1.6" />
          <path d="M15 16H31M15 21H25" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="24" y="20" width="32" height="20" rx="6" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.5" />
          <path d="M31 28H48M31 33H42" stroke="var(--color-muted)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'reading':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <path d="M10 12C10 10.2 11.4 8.8 13.2 8.8H30.5V39.2H13.2C11.4 39.2 10 37.8 10 36V12Z" fill="var(--color-accent)" fillOpacity="0.1" stroke="var(--color-accent)" strokeWidth="1.6" />
          <path d="M54 12C54 10.2 52.6 8.8 50.8 8.8H33.5V39.2H50.8C52.6 39.2 54 37.8 54 36V12Z" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.5" />
          <path d="M15.5 16.5H25M15.5 22.5H25M15.5 28.5H22.5" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M39 16.5H48.5M39 22.5H48.5M39 28.5H45.5" stroke="var(--color-muted)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'builder':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <rect x="8" y="10" width="20" height="11" rx="4" fill="var(--color-accent)" fillOpacity="0.12" stroke="var(--color-accent)" strokeWidth="1.6" />
          <rect x="33" y="10" width="23" height="11" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule)" strokeWidth="1.5" />
          <rect x="14" y="27" width="36" height="11" rx="4" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.5" />
          <path d="M21 32.5H43" stroke="var(--color-accent)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'writing':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-11 h-9 mono-adapt" aria-hidden="true">
          <rect x="13" y="8" width="28" height="32" rx="5" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.5" />
          <path d="M19.5 16.5H34.5M19.5 22.5H33M19.5 28.5H28" stroke="var(--color-muted)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M39 32.5L49.5 16.5L54 19.5L43.5 35.5L37.5 37L39 32.5Z" fill="var(--color-accent)" fillOpacity="0.14" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
  }
};

/* ============================================================================
 * INTERFACE STYLE MINIATURE PREVIEW (Pure SVG — immune to active [data-style])
 * ============================================================================ */
export const UiStylePreview: React.FC<{ styleId: UiStyle; className?: string }> = ({
  styleId,
  className = 'w-full h-11',
}) => {
  switch (styleId) {
    case 'sharply':
      return (
        <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="84" height="40" rx="1" fill="var(--color-paper)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="13" y="10" width="64" height="26" rx="1" fill="var(--color-ink)" opacity="0.85" />
          <rect x="10" y="7" width="64" height="26" rx="1" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeWidth="1.4" />
          <rect x="16" y="13" width="24" height="4" rx="0.5" fill="var(--color-ink)" />
          <rect x="16" y="20" width="16" height="2.5" rx="0.5" fill="var(--color-muted)" opacity="0.65" />
          <rect x="49" y="15" width="19" height="10" rx="1" fill="var(--color-accent)" stroke="var(--color-ink)" strokeWidth="1.2" />
        </svg>
      );
    case 'materialyou':
      return (
        <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="84" height="40" rx="14" fill="var(--color-accent-soft)" opacity="0.65" />
          <rect x="8" y="8" width="72" height="28" rx="13" fill="var(--color-paper-2)" opacity="0.92" />
          <rect x="15" y="15" width="22" height="4.5" rx="2.25" fill="var(--color-ink)" opacity="0.85" />
          <rect x="15" y="22.5" width="14" height="3" rx="1.5" fill="var(--color-muted)" opacity="0.5" />
          <rect x="46" y="14" width="27" height="14" rx="7" fill="var(--color-accent)" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="84" height="40" rx="11" fill="var(--color-paper)" />
          <circle cx="26" cy="14" r="14" fill="var(--color-accent)" opacity="0.22" />
          <circle cx="68" cy="30" r="13" fill="var(--color-accent)" opacity="0.16" />
          <rect x="9" y="8" width="70" height="28" rx="9" fill="var(--color-paper-2)" fillOpacity="0.72" stroke="var(--color-rule)" strokeWidth="1" />
          <line x1="17" y1="9" x2="71" y2="9" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.2" strokeLinecap="round" />
          <rect x="16" y="15" width="22" height="4" rx="2" fill="var(--color-ink)" opacity="0.85" />
          <rect x="16" y="22" width="15" height="2.6" rx="1.3" fill="var(--color-muted)" opacity="0.55" />
          <rect x="48" y="15" width="24" height="12" rx="6" fill="var(--color-accent)" opacity="0.92" />
        </svg>
      );
    case 'editorial':
      return (
        <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="84" height="40" rx="5" fill="var(--color-paper)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="9" y="7" width="70" height="30" rx="4" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeOpacity="0.22" strokeWidth="1" />
          <text x="15" y="24" fill="var(--color-ink)" fontSize="14" fontWeight="600" fontFamily="Playfair Display, Georgia, serif">
            Aa
          </text>
          <line x1="15" y1="29" x2="43" y2="29" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="1" />
          <rect x="50" y="16" width="22" height="11" rx="2.5" fill="var(--color-ink)" />
        </svg>
      );
    case 'default':
    default:
      return (
        <svg viewBox="0 0 88 44" fill="none" aria-hidden="true" className={className}>
          {/* Refined Modern Studio card with crisp border & flat matte CTA */}
          <rect x="2" y="2" width="84" height="40" rx="10" fill="var(--color-paper)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="9" y="8" width="70" height="28" rx="8" fill="var(--color-paper-2)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="16" y="14.5" width="22" height="3.8" rx="1.9" fill="var(--color-ink)" opacity="0.82" />
          <rect x="16" y="22" width="15" height="2.4" rx="1.2" fill="var(--color-muted)" opacity="0.52" />
          <rect x="49" y="15.5" width="22" height="11" rx="4" fill="var(--color-accent)" />
        </svg>
      );
  }
};
