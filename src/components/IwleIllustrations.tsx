import React, { useId } from 'react';
import type { ColorPalette, UiStyle } from '../types';

/**
 * Custom offline-first studio vector illustrations for IWLE (I Wanna Learn English)
 * 6 Distinct Color Worlds & Studio Companion Characters:
 *  - meadow     : Sprout (Leafy Frog)
 *  - ocean      : Pip (Lagoon Otter)
 *  - sakura     : Mochi (Blossom Bunny)
 *  - sunset     : Foxy (Amber Fox)
 *  - cosmic     : Luna (Starlight Cat)
 *  - monochrome : Noir (Ink Panda)
 * Layered gradients with unique useId() keys, crisp at any DPI, zero network calls.
 */

const LOGO_COLORS: Record<
  ColorPalette,
  { bg1: string; bg2: string; eye: string; crest1: string; crest2: string }
> = {
  meadow: { bg1: '#2e8b63', bg2: '#1a6445', eye: '#182b22', crest1: '#e6f5ec', crest2: '#a8d9be' },
  ocean: { bg1: '#357eab', bg2: '#1c5a82', eye: '#142636', crest1: '#e6f2fa', crest2: '#a5cde6' },
  sakura: { bg1: '#ba5a80', bg2: '#8f395b', eye: '#2e1823', crest1: '#f9ebf1', crest2: '#e4b3c7' },
  sunset: { bg1: '#c96f3a', bg2: '#9c4c1f', eye: '#301d13', crest1: '#faefe6', crest2: '#e8c1a3' },
  cosmic: { bg1: '#6f61c2', bg2: '#4d4099', eye: '#1d1933', crest1: '#efedf9', crest2: '#c2b9ea' },
  monochrome: { bg1: '#3f3f46', bg2: '#1b1b1f', eye: '#141417', crest1: '#f4f4f5', crest2: '#a1a1aa' },
};

export const IwleLogoMark: React.FC<{ className?: string; palette?: ColorPalette }> = ({
  className = 'w-8 h-8',
  palette = 'meadow',
}) => {
  const uid = useId();
  const c = LOGO_COLORS[palette];

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor={c.bg1} />
          <stop offset="1" stopColor={c.bg2} />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill={`url(#${uid}-bg)`} />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11.25" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />

      {/* Palette-specific miniature crown motif */}
      {palette === 'meadow' && (
        <>
          <path d="M20 13V9.5" stroke="#D9F99D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 11C16.5 10.5 14 8.2 15 6.2C18 6.2 20.2 8.5 20 11Z" fill={c.crest1} />
          <path d="M20 10.5C23.5 9.8 26 7.8 25 5.8C22 5.8 19.8 8.2 20 10.5Z" fill={c.crest2} />
        </>
      )}
      {palette === 'ocean' && (
        <>
          <path d="M20 12.5C20 9 17.2 7.5 15.2 8.8" stroke={c.crest1} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 12.5C20 9 22.8 7.5 24.8 8.8" stroke={c.crest2} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="7.2" r="2" fill={c.crest1} />
        </>
      )}
      {palette === 'sakura' && (
        <>
          <ellipse cx="14.5" cy="9.2" rx="2.6" ry="5.5" transform="rotate(-12 14.5 9.2)" fill={c.crest1} />
          <ellipse cx="25.5" cy="9.2" rx="2.6" ry="5.5" transform="rotate(12 25.5 9.2)" fill={c.crest2} />
        </>
      )}
      {palette === 'sunset' && (
        <>
          <path d="M11 16L13.5 6.5L19.5 13.5Z" fill={c.crest1} />
          <path d="M29 16L26.5 6.5L20.5 13.5Z" fill={c.crest2} />
        </>
      )}
      {palette === 'cosmic' && (
        <>
          <path d="M11.5 15.5L13.5 8L18.5 13.5Z" fill={c.crest2} />
          <path d="M28.5 15.5L26.5 8L21.5 13.5Z" fill={c.crest2} />
          <path d="M21.5 5.8C19.5 6.3 18.7 8.4 19.6 10.2C20.2 11.4 21.6 12 22.8 11.7C21.1 11.3 20.4 9.7 21 8C21.3 7.1 21.9 6.4 22.6 6C22.2 5.8 21.8 5.7 21.5 5.8Z" fill={c.crest1} />
        </>
      )}
      {palette === 'monochrome' && (
        <>
          <circle cx="13" cy="12" r="4.5" fill="#18181B" stroke={c.crest1} strokeWidth="1.4" />
          <circle cx="27" cy="12" r="4.5" fill="#18181B" stroke={c.crest1} strokeWidth="1.4" />
          <path d="M20 5.5L21 8L23.5 9L21 10L20 12.5L19 10L16.5 9L19 8L20 5.5Z" fill={c.crest1} />
        </>
      )}

      {/* Rounded face badge */}
      <rect x="9" y="14" width="22" height="17" rx="8.5" fill="#FFFFFF" />
      <circle cx="15.5" cy="22" r="2.2" fill={c.eye} />
      <circle cx="24.5" cy="22" r="2.2" fill={c.eye} />
      <circle cx="16.2" cy="21.2" r="0.7" fill="#FFFFFF" />
      <circle cx="25.2" cy="21.2" r="0.7" fill="#FFFFFF" />
      <path d="M17.8 26C19 27.6 21 27.6 22.2 26" stroke={c.eye} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

/* ============================================================================
 * 6 UNIQUE COMPANION MASCOTS (IwleMascot)
 * ============================================================================ */

const SproutFrogMascot: React.FC<{ className?: string; mood: 'cheer' | 'peek' }> = ({
  className,
  mood,
}) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-hood`} x1="60" y1="20" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60DC33" />
          <stop offset="0.65" stopColor="#43B61C" />
          <stop offset="1" stopColor="#2F9411" />
        </linearGradient>
        <linearGradient id={`${uid}-leafL`} x1="48" y1="4" x2="60" y2="16" gradientUnits="userSpaceOnUse">
          <stop stopColor="#94F765" />
          <stop offset="1" stopColor="#49C31F" />
        </linearGradient>
        <linearGradient id={`${uid}-leafR`} x1="72" y1="3" x2="60" y2="15" gradientUnits="userSpaceOnUse">
          <stop stopColor="#72E544" />
          <stop offset="1" stopColor="#35A214" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.5" cy="0.35" r="0.7">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F5F3EC" />
        </radialGradient>
      </defs>

      {/* Sprout on top */}
      <path d="M60 24C60 16 60 11 60 11" stroke="#399E17" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 14.5C52.5 13.5 47 8.5 49.5 4C56 4 61 9 60 14.5Z" fill={`url(#${uid}-leafL)`} />
      <path d="M60 13.5C67.5 11.5 73 7 71.5 3C65 3 60 8 60 13.5Z" fill={`url(#${uid}-leafR)`} />

      {/* Frog hood eye-bumps */}
      <circle cx="33" cy="31" r="14.5" fill={`url(#${uid}-hood)`} />
      <circle cx="87" cy="31" r="14.5" fill={`url(#${uid}-hood)`} />
      <circle cx="33" cy="31" r="8" fill="#F9FFF6" />
      <circle cx="87" cy="31" r="8" fill="#F9FFF6" />
      <circle cx="34.5" cy="31" r="4.2" fill="#153516" />
      <circle cx="85.5" cy="31" r="4.2" fill="#153516" />
      <circle cx="36" cy="29.3" r="1.5" fill="#FFFFFF" />
      <circle cx="87" cy="29.3" r="1.5" fill="#FFFFFF" />

      {/* Hood head */}
      <rect x="20" y="24" width="80" height="67" rx="33.5" fill={`url(#${uid}-hood)`} />
      <path d="M35 31.5C47 26.5 73 26.5 85 31.5" stroke="#A6F783" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Rosy ear puffs */}
      <ellipse cx="24.5" cy="63" rx="6.5" ry="11.5" fill="#F9A8BC" />
      <ellipse cx="95.5" cy="63" rx="6.5" ry="11.5" fill="#F9A8BC" />
      <ellipse cx="24" cy="60" rx="2.5" ry="4.5" fill="#FFD1DD" opacity="0.7" />
      <ellipse cx="95" cy="60" rx="2.5" ry="4.5" fill="#FFD1DD" opacity="0.7" />

      {/* Inner cream face */}
      <rect x="29" y="38" width="62" height="45" rx="22.5" fill={`url(#${uid}-face)`} />

      {/* Warm blush cheeks */}
      <ellipse cx="41.5" cy="67.5" rx="6" ry="3.4" fill="#FBB6CE" opacity="0.75" />
      <ellipse cx="78.5" cy="67.5" rx="6" ry="3.4" fill="#FBB6CE" opacity="0.75" />

      {/* Glossy eyes */}
      <circle cx="48" cy="58" r="4.7" fill="#153516" />
      <circle cx="72" cy="58" r="4.7" fill="#153516" />
      <circle cx="49.6" cy="56.3" r="1.6" fill="#FFFFFF" />
      <circle cx="73.6" cy="56.3" r="1.6" fill="#FFFFFF" />
      <circle cx="46.5" cy="60.2" r="0.8" fill="#FFFFFF" opacity="0.6" />
      <circle cx="70.5" cy="60.2" r="0.8" fill="#FFFFFF" opacity="0.6" />

      {/* Smile */}
      <path
        d={mood === 'cheer' ? 'M52.5 66.5C55.5 73.5 64.5 73.5 67.5 66.5' : 'M54.5 68C57.5 72.5 62.5 72.5 65.5 68'}
        stroke="#153516"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Paws */}
      <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#153A16" opacity="0.16" />
      <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#153A16" opacity="0.16" />
      <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#52CE26" />
      <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#52CE26" />
      <ellipse cx="36" cy="92.5" rx="6" ry="3.4" fill="#A9F38B" opacity="0.55" />
      <ellipse cx="84" cy="92.5" rx="6" ry="3.4" fill="#A9F38B" opacity="0.55" />
    </svg>
  );
};

const PipOtterMascot: React.FC<{ className?: string; mood: 'cheer' | 'peek' }> = ({
  className,
  mood,
}) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-hood`} x1="60" y1="22" x2="60" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="0.62" stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={`${uid}-spout`} x1="60" y1="4" x2="60" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BAE6FD" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.5" cy="0.35" r="0.72">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EEF8FF" />
        </radialGradient>
      </defs>

      {/* Playful Lagoon Water-Spout & Droplets */}
      <path d="M60 25C60 15 53 10 47.5 12.5" stroke={`url(#${uid}-spout)`} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M60 25C60 15 67 10 72.5 12.5" stroke={`url(#${uid}-spout)`} strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="60" cy="8.5" r="3.4" fill="#7DD3FC" />
      <circle cx="44.5" cy="15.5" r="2.2" fill="#BAE6FD" />
      <circle cx="75.5" cy="15.5" r="2.2" fill="#BAE6FD" />

      {/* Cute rounded Sea-Otter Ears */}
      <circle cx="29" cy="36" r="12.5" fill={`url(#${uid}-hood)`} />
      <circle cx="91" cy="36" r="12.5" fill={`url(#${uid}-hood)`} />
      <circle cx="29" cy="36" r="6.5" fill="#BAE6FD" />
      <circle cx="91" cy="36" r="6.5" fill="#BAE6FD" />

      {/* Main Round Otter/Lagoon Hood */}
      <rect x="19" y="24" width="82" height="68" rx="34" fill={`url(#${uid}-hood)`} />
      <path d="M36 31.5C49 26.5 71 26.5 84 31.5" stroke="#BAE6FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Side fins / cheek tufts */}
      <ellipse cx="18.5" cy="64" rx="5.5" ry="10.5" fill="#0284C7" />
      <ellipse cx="101.5" cy="64" rx="5.5" ry="10.5" fill="#0284C7" />

      {/* Inner Pearl-White Face */}
      <rect x="28" y="38" width="64" height="46" rx="23" fill={`url(#${uid}-face)`} />

      {/* Tiny sea-shell scarf / collar band */}
      <path d="M40 85C50 90 70 90 80 85" stroke="#2DD4BF" strokeWidth="5" strokeLinecap="round" />

      {/* Coral blush cheeks */}
      <ellipse cx="40.5" cy="67" rx="6" ry="3.3" fill="#FDA4AF" opacity="0.7" />
      <ellipse cx="79.5" cy="67" rx="6" ry="3.3" fill="#FDA4AF" opacity="0.7" />

      {/* Subtle otter whiskers */}
      <path d="M30 63H36M30.5 67.5H36" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
      <path d="M84 63H90M84 67.5H89.5" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />

      {/* Glossy deep-navy eyes */}
      <circle cx="48" cy="57.5" r="4.8" fill="#0B2540" />
      <circle cx="72" cy="57.5" r="4.8" fill="#0B2540" />
      <circle cx="49.7" cy="55.8" r="1.7" fill="#FFFFFF" />
      <circle cx="73.7" cy="55.8" r="1.7" fill="#FFFFFF" />
      <circle cx="46.5" cy="59.8" r="0.85" fill="#FFFFFF" opacity="0.65" />
      <circle cx="70.5" cy="59.8" r="0.85" fill="#FFFFFF" opacity="0.65" />

      {/* Cute Otter Nose & Smile */}
      <ellipse cx="60" cy="63" rx="3.4" ry="2.2" fill="#0B2540" />
      <path
        d={
          mood === 'cheer'
            ? 'M52.5 67.5C55.5 74 64.5 74 67.5 67.5'
            : 'M54 68C56.5 71.5 59.5 70.5 60 67.5C60.5 70.5 63.5 71.5 66 68'
        }
        stroke="#0B2540"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Flippers / Paws resting on card edge */}
      <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#0C2944" opacity="0.16" />
      <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#0C2944" opacity="0.16" />
      <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#0EA5E9" />
      <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#0EA5E9" />
      <ellipse cx="36" cy="92.5" rx="6" ry="3.4" fill="#BAE6FD" opacity="0.6" />
      <ellipse cx="84" cy="92.5" rx="6" ry="3.4" fill="#BAE6FD" opacity="0.6" />
    </svg>
  );
};

const MochiBunnyMascot: React.FC<{ className?: string; mood: 'cheer' | 'peek' }> = ({
  className,
  mood,
}) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-hood`} x1="60" y1="26" x2="60" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F984B8" />
          <stop offset="0.65" stopColor="#EC4899" />
          <stop offset="1" stopColor="#BE185D" />
        </linearGradient>
        <linearGradient id={`${uid}-ear`} x1="40" y1="4" x2="46" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDA4CE" />
          <stop offset="1" stopColor="#EC4899" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.5" cy="0.35" r="0.72">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFF5F8" />
        </radialGradient>
      </defs>

      {/* Tall Bunny Ears (right ear gently tilted for charm) */}
      <ellipse cx="42" cy="21" rx="9.5" ry="20" transform="rotate(-10 42 21)" fill={`url(#${uid}-ear)`} />
      <ellipse cx="42.5" cy="22" rx="4.8" ry="13.5" transform="rotate(-10 42.5 22)" fill="#FFE4F0" />

      <ellipse cx="79" cy="22" rx="9.5" ry="19.5" transform="rotate(14 79 22)" fill={`url(#${uid}-ear)`} />
      <ellipse cx="78.5" cy="23" rx="4.8" ry="13" transform="rotate(14 78.5 23)" fill="#FFE4F0" />

      {/* Bunny Hood */}
      <rect x="20" y="27" width="80" height="65" rx="32.5" fill={`url(#${uid}-hood)`} />
      <path d="M36 34.5C48 30 72 30 84 34.5" stroke="#FBCFE8" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />

      {/* Tiny 5-Petal Sakura Flower tucked near left ear */}
      <g transform="translate(31 32)">
        <circle cx="0" cy="-5" r="3.8" fill="#FFF1F6" />
        <circle cx="4.8" cy="-1.5" r="3.8" fill="#FFE4F0" />
        <circle cx="3" cy="4.2" r="3.8" fill="#FFF1F6" />
        <circle cx="-3" cy="4.2" r="3.8" fill="#FFE4F0" />
        <circle cx="-4.8" cy="-1.5" r="3.8" fill="#FFF1F6" />
        <circle cx="0" cy="0" r="2.6" fill="#FBBF24" />
      </g>

      {/* Inner Cream Face */}
      <rect x="29" y="40" width="62" height="44" rx="22" fill={`url(#${uid}-face)`} />

      {/* Sweet rosy cheeks */}
      <ellipse cx="41" cy="68" rx="6.5" ry="3.5" fill="#F9A8D4" opacity="0.82" />
      <ellipse cx="79" cy="68" rx="6.5" ry="3.5" fill="#F9A8D4" opacity="0.82" />

      {/* Expressive berry-dark eyes */}
      <circle cx="48" cy="59" r="4.7" fill="#3D0F24" />
      <circle cx="72" cy="59" r="4.7" fill="#3D0F24" />
      <circle cx="49.7" cy="57.2" r="1.7" fill="#FFFFFF" />
      <circle cx="73.7" cy="57.2" r="1.7" fill="#FFFFFF" />
      <circle cx="46.5" cy="61.2" r="0.85" fill="#FFFFFF" opacity="0.65" />
      <circle cx="70.5" cy="61.2" r="0.85" fill="#FFFFFF" opacity="0.65" />

      {/* Tiny pink bunny nose + cheerful w-smile */}
      <path d="M57.5 63.5L60 66L62.5 63.5Z" fill="#EC4899" />
      <path
        d={
          mood === 'cheer'
            ? 'M52.5 68C55.5 74.5 64.5 74.5 67.5 68'
            : 'M54.5 69C56.8 72 59.5 71 60 68.5C60.5 71 63.2 72 65.5 69'
        }
        stroke="#3D0F24"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Paws resting on edge */}
      <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#4A122A" opacity="0.16" />
      <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#4A122A" opacity="0.16" />
      <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#F472B6" />
      <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#F472B6" />
      <ellipse cx="36" cy="92.5" rx="6" ry="3.4" fill="#FCE7F3" opacity="0.65" />
      <ellipse cx="84" cy="92.5" rx="6" ry="3.4" fill="#FCE7F3" opacity="0.65" />
    </svg>
  );
};

const FoxyAmberMascot: React.FC<{ className?: string; mood: 'cheer' | 'peek' }> = ({
  className,
  mood,
}) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-hood`} x1="60" y1="22" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB923C" />
          <stop offset="0.6" stopColor="#EA580C" />
          <stop offset="1" stopColor="#C2410C" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.5" cy="0.4" r="0.72">
          <stop stopColor="#FFFDF9" />
          <stop offset="1" stopColor="#FEF3E2" />
        </radialGradient>
      </defs>

      {/* Pointed Fox Ears with Dark Cocoa Tips & Cream Inner Triangles */}
      <path d="M23 45L29 8L52 29Z" fill={`url(#${uid}-hood)`} strokeLinejoin="round" />
      <path d="M29 8L26.5 22L38 17.5Z" fill="#431407" />
      <path d="M29.5 39L32.5 19L45 31Z" fill="#FEF3C7" />

      <path d="M97 45L91 8L68 29Z" fill={`url(#${uid}-hood)`} strokeLinejoin="round" />
      <path d="M91 8L93.5 22L82 17.5Z" fill="#431407" />
      <path d="M90.5 39L87.5 19L75 31Z" fill="#FEF3C7" />

      {/* Playful head fur tuft */}
      <path d="M55 25C57 17 62 15 64 23C66.5 18 70 19 68 26Z" fill="#FB923C" />

      {/* Fox Head */}
      <rect x="20" y="24" width="80" height="68" rx="33" fill={`url(#${uid}-hood)`} />
      <path d="M36 31.5C48 26.5 72 26.5 84 31.5" stroke="#FED7AA" strokeWidth="3.2" strokeLinecap="round" opacity="0.6" />

      {/* Iconic Fox Cream Cheek Sweep */}
      <path
        d="M24 61C24 47 36 41 47 45C52 47 56 51 60 51C64 51 68 47 73 45C84 41 96 47 96 61C96 76 82 85 60 85C38 85 24 76 24 61Z"
        fill={`url(#${uid}-face)`}
      />

      {/* Fluffy cheek tufts */}
      <path d="M18 65L25 60L24 70Z" fill="#FEF3E2" />
      <path d="M102 65L95 60L96 70Z" fill="#FEF3E2" />

      {/* Warm Peach Blush */}
      <ellipse cx="39" cy="68" rx="6" ry="3.3" fill="#FDA4AF" opacity="0.65" />
      <ellipse cx="81" cy="68" rx="6" ry="3.3" fill="#FDA4AF" opacity="0.65" />

      {/* Glossy Espresso Eyes */}
      <circle cx="47.5" cy="59" r="4.7" fill="#2B1105" />
      <circle cx="72.5" cy="59" r="4.7" fill="#2B1105" />
      <circle cx="49.2" cy="57.2" r="1.7" fill="#FFFFFF" />
      <circle cx="74.2" cy="57.2" r="1.7" fill="#FFFFFF" />
      <circle cx="46" cy="61.2" r="0.85" fill="#FFFFFF" opacity="0.6" />
      <circle cx="71" cy="61.2" r="0.85" fill="#FFFFFF" opacity="0.6" />

      {/* Cute Fox Nose & Smile */}
      <ellipse cx="60" cy="64.5" rx="3.8" ry="2.5" fill="#2B1105" />
      <path
        d={
          mood === 'cheer'
            ? 'M52.5 69C55.5 75.5 64.5 75.5 67.5 69'
            : 'M54.5 69.5C57.5 73.5 62.5 73.5 65.5 69.5'
        }
        stroke="#2B1105"
        strokeWidth="2.9"
        strokeLinecap="round"
      />

      {/* Peeking Fox Paws (dark cocoa mittens!) */}
      <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#431407" opacity="0.18" />
      <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#431407" opacity="0.18" />
      <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#5C240B" />
      <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#5C240B" />
      <ellipse cx="36" cy="92.5" rx="5.5" ry="3.2" fill="#FB923C" opacity="0.55" />
      <ellipse cx="84" cy="92.5" rx="5.5" ry="3.2" fill="#FB923C" opacity="0.55" />
    </svg>
  );
};

const LunaCatMascot: React.FC<{ className?: string; mood: 'cheer' | 'peek' }> = ({
  className,
  mood,
}) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-hood`} x1="60" y1="22" x2="60" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="0.62" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.5" cy="0.35" r="0.72">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F3EEFF" />
        </radialGradient>
      </defs>

      {/* Floating tiny starlight sparkles above */}
      <path d="M60 4L61.4 8.2L65.6 9.6L61.4 11L60 15.2L58.6 11L54.4 9.6L58.6 8.2L60 4Z" fill="#FDE047" />
      <circle cx="46" cy="12" r="1.8" fill="#DDD6FE" />
      <circle cx="74" cy="13" r="1.6" fill="#FDE047" />

      {/* Pointed Cosmic Cat Ears */}
      <path d="M23 47L28 13L51 30Z" fill={`url(#${uid}-hood)`} />
      <path d="M29.5 40L32 22L44 32Z" fill="#DDD6FE" />

      <path d="M97 47L92 13L69 30Z" fill={`url(#${uid}-hood)`} />
      <path d="M90.5 40L88 22L76 32Z" fill="#DDD6FE" />

      {/* Main Cat Hood */}
      <rect x="20" y="25" width="80" height="67" rx="33.5" fill={`url(#${uid}-hood)`} />
      <path d="M36 32C48 27 72 27 84 32" stroke="#DDD6FE" strokeWidth="3" strokeLinecap="round" opacity="0.6" />

      {/* Golden Crescent Moon Emblem on Forehead */}
      <path
        d="M61.8 29.5C58.6 30 56.8 33 58 35.8C58.9 37.8 61.1 38.8 63.2 38.2C60.7 37.6 59.7 35.1 60.6 32.7C61.1 31.3 62 30.2 63.2 29.7C62.7 29.5 62.2 29.4 61.8 29.5Z"
        fill="#FDE047"
      />

      {/* Inner Moon-Cream Face */}
      <rect x="29" y="40" width="62" height="44" rx="22" fill={`url(#${uid}-face)`} />

      {/* Soft Lavender-Pink Blush */}
      <ellipse cx="40.5" cy="68" rx="6" ry="3.3" fill="#F0ABFC" opacity="0.72" />
      <ellipse cx="79.5" cy="68" rx="6" ry="3.3" fill="#F0ABFC" opacity="0.72" />

      {/* Delicate Cat Whiskers */}
      <path d="M27 61L34 62.5M27 66.5L34 66" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
      <path d="M93 61L86 62.5M93 66.5L86 66" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />

      {/* Starry Indigo Eyes */}
      <circle cx="48" cy="59" r="4.9" fill="#1E1042" />
      <circle cx="72" cy="59" r="4.9" fill="#1E1042" />
      <circle cx="49.7" cy="57.2" r="1.8" fill="#FFFFFF" />
      <circle cx="73.7" cy="57.2" r="1.8" fill="#FFFFFF" />
      <circle cx="46.4" cy="61.3" r="1.1" fill="#FDE047" />
      <circle cx="70.4" cy="61.3" r="1.1" fill="#FDE047" />

      {/* Sweet Cat Smile */}
      <path
        d={
          mood === 'cheer'
            ? 'M52.5 67.5C55.5 74 64.5 74 67.5 67.5'
            : 'M54.5 68.5C56.8 71.8 59.5 70.8 60 68C60.5 70.8 63.2 71.8 65.5 68.5'
        }
        stroke="#1E1042"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Peeking Violet Paws */}
      <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#21124A" opacity="0.18" />
      <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#21124A" opacity="0.18" />
      <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#8B5CF6" />
      <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#8B5CF6" />
      <ellipse cx="36" cy="92.5" rx="6" ry="3.4" fill="#DDD6FE" opacity="0.6" />
      <ellipse cx="84" cy="92.5" rx="6" ry="3.4" fill="#DDD6FE" opacity="0.6" />
    </svg>
  );
};

const NoirPandaMascot: React.FC<{ className?: string; mood: 'cheer' | 'peek' }> = ({
  className,
  mood,
}) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-ink`} x1="60" y1="16" x2="60" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3F3F46" />
          <stop offset="0.55" stopColor="#18181B" />
          <stop offset="1" stopColor="#09090B" />
        </linearGradient>
        <radialGradient id={`${uid}-face`} cx="0.5" cy="0.34" r="0.74">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.72" stopColor="#F4F4F5" />
          <stop offset="1" stopColor="#E4E4E7" />
        </radialGradient>
        <linearGradient id={`${uid}-patch`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#27272A" />
          <stop offset="1" stopColor="#09090B" />
        </linearGradient>
      </defs>

      {/* Minimalist Editorial Ink Sparkle Accent Above Head */}
      <path d="M60 4L61.5 8.4L65.9 9.9L61.5 11.4L60 15.8L58.5 11.4L54.1 9.9L58.5 8.4L60 4Z" fill="#71717A" />
      <circle cx="47" cy="12.5" r="1.7" fill="#A1A1AA" />
      <circle cx="73" cy="13" r="1.5" fill="#52525B" />

      {/* Iconic Round Ink-Black Panda Ears */}
      <circle cx="30" cy="33" r="14.5" fill={`url(#${uid}-ink)`} />
      <circle cx="90" cy="33" r="14.5" fill={`url(#${uid}-ink)`} />
      <circle cx="29" cy="32" r="7" fill="#3F3F46" opacity="0.55" />
      <circle cx="91" cy="32" r="7" fill="#3F3F46" opacity="0.55" />
      <path d="M22 26C24.5 22.5 29.5 21 34 22" stroke="#71717A" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <path d="M98 26C95.5 22.5 90.5 21 86 22" stroke="#71717A" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* Crisp Snow-White Panda Head with Subtle Graphite Rim */}
      <rect
        x="20"
        y="24"
        width="80"
        height="67"
        rx="33.5"
        fill={`url(#${uid}-face)`}
        stroke="#27272A"
        strokeWidth="2.4"
      />
      <path d="M38 31C50 26.5 70 26.5 82 31" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />

      {/* Subtle Graphite Cheek Tufts */}
      <ellipse cx="22.5" cy="64" rx="4.2" ry="7.5" fill="#E4E4E7" stroke="#27272A" strokeWidth="1.8" />
      <ellipse cx="97.5" cy="64" rx="4.2" ry="7.5" fill="#E4E4E7" stroke="#27272A" strokeWidth="1.8" />

      {/* Iconic Tilted Charcoal Panda Eye Patches */}
      <ellipse cx="45" cy="57.5" rx="12" ry="9.5" transform="rotate(-16 45 57.5)" fill={`url(#${uid}-patch)`} />
      <ellipse cx="75" cy="57.5" rx="12" ry="9.5" transform="rotate(16 75 57.5)" fill={`url(#${uid}-patch)`} />

      {/* Expressive Glossy Panda Eyes inside Eye Patches */}
      <circle cx="46.5" cy="57" r="4.4" fill="#FFFFFF" />
      <circle cx="73.5" cy="57" r="4.4" fill="#FFFFFF" />
      <circle cx="47.2" cy="57.2" r="2.8" fill="#09090B" />
      <circle cx="72.8" cy="57.2" r="2.8" fill="#09090B" />
      <circle cx="48.4" cy="55.6" r="1.35" fill="#FFFFFF" />
      <circle cx="74" cy="55.6" r="1.35" fill="#FFFFFF" />
      <circle cx="45.6" cy="58.9" r="0.7" fill="#E4E4E7" />
      <circle cx="71.2" cy="58.9" r="0.7" fill="#E4E4E7" />

      {/* Soft Cool-Silver Cheek Shading (Zero Color) */}
      <ellipse cx="38.5" cy="70.5" rx="5.8" ry="3.1" fill="#D4D4D8" opacity="0.85" />
      <ellipse cx="81.5" cy="70.5" rx="5.8" ry="3.1" fill="#D4D4D8" opacity="0.85" />

      {/* Cute Ink Button Nose & Panda Smile */}
      <ellipse cx="60" cy="63.5" rx="3.9" ry="2.5" fill="#111113" />
      <ellipse cx="59.2" cy="62.7" rx="1.2" ry="0.65" fill="#71717A" opacity="0.8" />
      <path
        d={
          mood === 'cheer'
            ? 'M52 68.5C55.2 75.2 64.8 75.2 68 68.5'
            : 'M54 69C56.5 72.3 59.5 71.2 60 68.2C60.5 71.2 63.5 72.3 66 69'
        }
        stroke="#111113"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crisp Editorial Monochrome Bow-Tie */}
      <path d="M52 84.5L59 88L52 91.5Z" fill="#18181B" />
      <path d="M68 84.5L61 88L68 91.5Z" fill="#18181B" />
      <circle cx="60" cy="88" r="2.6" fill="#D4D4D8" stroke="#18181B" strokeWidth="1.4" />

      {/* Peeking Obsidian Panda Paws with Silver Paw-Pad Highlights */}
      <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#09090B" opacity="0.2" />
      <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#09090B" opacity="0.2" />
      <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#18181B" stroke="#52525B" strokeWidth="1.2" />
      <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#18181B" stroke="#52525B" strokeWidth="1.2" />
      <ellipse cx="36" cy="92.8" rx="5.5" ry="3.1" fill="#A1A1AA" opacity="0.55" />
      <ellipse cx="84" cy="92.8" rx="5.5" ry="3.1" fill="#A1A1AA" opacity="0.55" />
    </svg>
  );
};

export const IwleMascot: React.FC<{
  className?: string;
  mood?: 'cheer' | 'peek';
  palette?: ColorPalette;
}> = ({ className = 'w-16 h-16', mood = 'peek', palette = 'meadow' }) => {
  const animClass = mood === 'cheer' ? 'animate-mascot-cheer' : 'animate-mascot-bob';
  const merged = `${className} ${animClass}`;
  switch (palette) {
    case 'ocean':
      return <PipOtterMascot className={merged} mood={mood} />;
    case 'sakura':
      return <MochiBunnyMascot className={merged} mood={mood} />;
    case 'sunset':
      return <FoxyAmberMascot className={merged} mood={mood} />;
    case 'cosmic':
      return <LunaCatMascot className={merged} mood={mood} />;
    case 'monochrome':
      return <NoirPandaMascot className={merged} mood={mood} />;
    case 'meadow':
    default:
      return <SproutFrogMascot className={merged} mood={mood} />;
  }
};

/* ============================================================================
 * PALETTE-ADAPTIVE HERO & REWARD ILLUSTRATIONS
 * ============================================================================ */

const SCENE_ACCENTS: Record<ColorPalette, { halo: string; dot: string; box1: string; box2: string; lid: string; shine: string }> = {
  meadow: { halo: '#89c9a8', dot: '#248259', box1: '#2d8a62', box2: '#1b6445', lid: '#449e77', shine: '#c2e6d3' },
  ocean: { halo: '#8fc0de', dot: '#236b99', box1: '#327ca8', box2: '#1c587d', lid: '#4c93bd', shine: '#c7e1f2' },
  sakura: { halo: '#d99cb4', dot: '#a8446c', box1: '#b8547c', box2: '#8a3557', lid: '#ca6d92', shine: '#f0d1de' },
  sunset: { halo: '#deb08e', dot: '#b85c28', box1: '#c46a35', box2: '#96491d', lid: '#d6814d', shine: '#f2d9c7' },
  cosmic: { halo: '#b2a8e0', dot: '#5b4db0', box1: '#6b5dc0', box2: '#4a3d94', lid: '#8375d1', shine: '#dcd7f2' },
  monochrome: { halo: '#d4d4d8', dot: '#71717a', box1: '#52525b', box2: '#27272a', lid: '#71717a', shine: '#e4e4e7' },
};

export const ConversationSceneSvg: React.FC<{ className?: string; palette?: ColorPalette }> = ({
  className = 'w-28 h-24',
  palette = 'meadow',
}) => {
  const uid = useId();
  const s = SCENE_ACCENTS[palette];
  const isMono = palette === 'monochrome';
  return (
    <svg viewBox="0 0 162 128" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.6" r="0.55">
          <stop stopColor={s.halo} stopOpacity="0.22" />
          <stop offset="1" stopColor={s.halo} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-shirt1`} x1="48" y1="84" x2="48" y2="128" gradientUnits="userSpaceOnUse">
          <stop stopColor={isMono ? '#71717A' : '#CF7C7A'} />
          <stop offset="1" stopColor={isMono ? '#3F3F46' : '#A85755'} />
        </linearGradient>
        <linearGradient id={`${uid}-shirt2`} x1="112" y1="84" x2="112" y2="128" gradientUnits="userSpaceOnUse">
          <stop stopColor={isMono ? '#D4D4D8' : '#D9A95E'} />
          <stop offset="1" stopColor={isMono ? '#71717A' : '#B38239'} />
        </linearGradient>
      </defs>

      <circle cx="82" cy="76" r="56" fill={`url(#${uid}-halo)`} />

      {/* Elevated Speech Bubble with subtle animated conversation dots */}
      <g className="animate-float-gentle">
        <rect x="65" y="12" width="46" height="30" rx="15" fill="#0B1310" opacity="0.28" />
        <rect x="64" y="9" width="46" height="30" rx="15" fill="#FFFFFF" />
        <path d="M77 37L70 46L85 39Z" fill="#FFFFFF" />
        <circle cx="77" cy="24" r="3.2" fill={isMono ? '#18181B' : '#182722'} className="bubble-dot-1" />
        <circle cx="87" cy="24" r="3.2" fill={s.dot} className="bubble-dot-2" />
        <circle cx="97" cy="24" r="3.2" fill={isMono ? '#18181B' : '#182722'} className="bubble-dot-3" />
      </g>

      {/* Left speaker */}
      <path d="M20 116C20 94 33 84 48 84C63 84 76 94 76 116V128H20V116Z" fill={`url(#${uid}-shirt1)`} />
      <path d="M40 84C42 91 54 91 56 84" fill={isMono ? '#E4E4E7' : '#FBC9A4'} />
      <path d="M29 58C29 41 38 33 48 33C58 33 67 41 67 58V69H29V58Z" fill={isMono ? '#18181B' : '#2A1C19'} />
      <circle cx="48" cy="60" r="17.5" fill={isMono ? '#E4E4E7' : '#FBC9A4'} />
      <path d="M30.5 54C36 44.5 56 44 65.5 55C63.5 40.5 56 35.5 48 35.5C38 35.5 30.5 43.5 30.5 54Z" fill={isMono ? '#18181B' : '#2A1C19'} />
      <ellipse cx="38" cy="64" rx="3" ry="1.8" fill={isMono ? '#A1A1AA' : '#F472B6'} opacity="0.45" />
      <ellipse cx="58" cy="64" rx="3" ry="1.8" fill={isMono ? '#A1A1AA' : '#F472B6'} opacity="0.45" />
      <circle cx="43" cy="60" r="2.3" fill={isMono ? '#09090B' : '#1B2A1C'} />
      <circle cx="53" cy="60" r="2.3" fill={isMono ? '#09090B' : '#1B2A1C'} />
      <path d="M44 67.5C46 70.5 50 70.5 52 67.5" stroke={isMono ? '#09090B' : '#1B2A1C'} strokeWidth="2.2" strokeLinecap="round" />

      {/* Right speaker */}
      <path d="M84 116C84 94 97 84 112 84C127 84 140 94 140 116V128H84V116Z" fill={`url(#${uid}-shirt2)`} />
      <path d="M104 84C106 91 118 91 120 84" fill={isMono ? '#D4D4D8' : '#F5BA90'} />
      <circle cx="112" cy="60" r="17.5" fill={isMono ? '#D4D4D8' : '#F5BA90'} />
      <path d="M94.5 57C94.5 42.5 103.5 35 113 35C123 35 129.5 43.5 129.5 57C123 48.5 106 48.5 94.5 57Z" fill={isMono ? '#27272A' : '#1E2520'} />
      <ellipse cx="102" cy="64" rx="3" ry="1.8" fill={isMono ? '#A1A1AA' : '#FB923C'} opacity="0.4" />
      <ellipse cx="122" cy="64" rx="3" ry="1.8" fill={isMono ? '#A1A1AA' : '#FB923C'} opacity="0.4" />
      <circle cx="107" cy="60" r="2.3" fill={isMono ? '#09090B' : '#1B2A1C'} />
      <circle cx="117" cy="60" r="2.3" fill={isMono ? '#09090B' : '#1B2A1C'} />
      <path d="M108 67.5C110 70.5 114 70.5 116 67.5" stroke={isMono ? '#09090B' : '#1B2A1C'} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
};

export const GoalRewardBoxSvg: React.FC<{
  className?: string;
  reached?: boolean;
  palette?: ColorPalette;
}> = ({ className = 'w-14 h-14', reached = false, palette = 'meadow' }) => {
  const uid = useId();
  const s = SCENE_ACCENTS[palette];
  const isMono = palette === 'monochrome';
  return (
    <svg
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} ${reached ? 'animate-mascot-cheer' : 'animate-float-gentle'}`}
    >
      <defs>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop stopColor={reached ? s.halo : isMono ? '#E4E4E7' : '#FDE68A'} stopOpacity="0.95" />
          <stop offset="1" stopColor={reached ? s.halo : isMono ? '#E4E4E7' : '#FDE68A'} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-box`} x1="34" y1="28" x2="34" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor={s.box1} />
          <stop offset="1" stopColor={s.box2} />
        </linearGradient>
      </defs>

      <circle cx="34" cy="34" r="30" fill={`url(#${uid}-glow)`} />
      <path d="M15 20L16.5 16L18 20L22 21.5L18 23L16.5 27L15 23L11 21.5L15 20Z" fill={isMono ? '#A1A1AA' : '#FBBF24'} />
      <path d="M52 14L53 11L54 14L57 15L54 16L53 19L52 16L49 15L52 14Z" fill={isMono ? '#71717A' : '#F59E0B'} />
      <circle cx="24" cy="17" r="4.8" fill={isMono ? '#E4E4E7' : '#FBBF24'} stroke={isMono ? '#52525B' : '#D97706'} strokeWidth="1.5" />
      <circle cx="36" cy="12" r="5.3" fill={isMono ? '#FFFFFF' : '#FDE047'} stroke={isMono ? '#52525B' : '#D97706'} strokeWidth="1.5" />
      <circle cx="46" cy="19" r="4.3" fill={isMono ? '#D4D4D8' : '#FBBF24'} stroke={isMono ? '#52525B' : '#D97706'} strokeWidth="1.5" />
      <rect x="16" y="29" width="36" height="26" rx="7" fill={`url(#${uid}-box)`} />
      <rect x="13" y="24" width="42" height="9.5" rx="4.5" fill={s.lid} />
      <rect x="13" y="24" width="42" height="2" rx="1" fill={s.shine} opacity="0.7" />
      <rect x="31" y="24" width="6" height="31" fill={isMono ? '#F4F4F5' : '#FBBF24'} />
      <rect x="16" y="38" width="36" height="5" fill={isMono ? '#F4F4F5' : '#FBBF24'} opacity="0.92" />
    </svg>
  );
};

export const QuickPracticeTileArt: React.FC<{
  kind: 'vocab' | 'shadowing' | 'dialogue' | 'reading' | 'builder' | 'writing' | 'listening';
}> = ({ kind }) => {
  switch (kind) {
    case 'listening':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <rect x="10" y="10" width="44" height="33" rx="9" fill="var(--color-accent)" fillOpacity="0.16" stroke="var(--color-accent)" strokeWidth="2" />
          <path d="M27.5 20.5L39 26.5L27.5 32.5V20.5Z" fill="var(--color-accent)" />
          <circle cx="52" cy="38" r="9.5" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.8" />
          <path d="M48.5 37.5V36.2C48.5 34.2 50.1 32.6 52 32.6C53.9 32.6 55.5 34.2 55.5 36.2V37.5" stroke="var(--color-ink-2)" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="47.2" y="37" width="2.4" height="4" rx="1.2" fill="var(--color-ink-2)" />
          <rect x="54.4" y="37" width="2.4" height="4" rx="1.2" fill="var(--color-ink-2)" />
        </svg>
      );
    case 'vocab':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <rect x="11" y="13" width="34" height="33" rx="8" fill="var(--color-paper-2)" stroke="var(--color-rule)" strokeWidth="2" />
          <rect x="26" y="8" width="35" height="36" rx="9" fill="var(--color-accent)" fillOpacity="0.16" stroke="var(--color-accent)" strokeWidth="2" />
          <text x="33.5" y="31.5" fill="var(--color-accent)" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
            Aa
          </text>
        </svg>
      );
    case 'shadowing':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <path d="M19 32V26C19 16.6 26.6 9.5 36 9.5C45.4 9.5 53 16.6 53 26V32" stroke="var(--color-ink-2)" strokeWidth="3.6" strokeLinecap="round" />
          <rect x="13.5" y="27" width="9.5" height="17" rx="4.75" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="2" />
          <rect x="49" y="27" width="9.5" height="17" rx="4.75" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="2" />
          <path d="M29.5 33.5V39.5M36 29.5V43.5M42.5 33.5V39.5" stroke="var(--color-accent)" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'dialogue':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <rect x="9" y="9" width="36" height="24" rx="10" fill="var(--color-accent)" fillOpacity="0.16" stroke="var(--color-accent)" strokeWidth="2" />
          <rect x="27" y="23" width="36" height="23" rx="10" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.8" />
          <circle cx="38.5" cy="34.5" r="2.2" fill="var(--color-accent)" />
          <circle cx="45" cy="34.5" r="2.2" fill="var(--color-muted)" />
          <circle cx="51.5" cy="34.5" r="2.2" fill="var(--color-accent)" />
        </svg>
      );
    case 'reading':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <path d="M11 14C11 11.5 13 9.5 15.5 9.5H34.5V45.5H15.5C13 45.5 11 43.5 11 41V14Z" fill="var(--color-accent)" fillOpacity="0.15" stroke="var(--color-accent)" strokeWidth="2" />
          <path d="M61 14C61 11.5 59 9.5 56.5 9.5H37.5V45.5H56.5C59 45.5 61 43.5 61 41V14Z" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.8" />
          <path d="M17.5 19H28M17.5 26H28M17.5 33H25" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 19H54.5M44 26H54.5M44 33H51.5" stroke="var(--color-muted)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'builder':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <rect x="9" y="11" width="23" height="14" rx="5" fill="var(--color-accent)" fillOpacity="0.18" stroke="var(--color-accent)" strokeWidth="2" />
          <rect x="38" y="11" width="25" height="14" rx="5" fill="var(--color-paper-2)" stroke="var(--color-rule)" strokeWidth="2" />
          <rect x="16" y="31" width="40" height="14" rx="5" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.8" />
          <path d="M24 38H48" stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'writing':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-12 h-10 mono-adapt" aria-hidden="true">
          <rect x="15" y="9" width="32" height="38" rx="7" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.8" />
          <path d="M22.5 19H39.5M22.5 26.5H37.5M22.5 34H32" stroke="var(--color-muted)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M44 37.5L56 19L61.5 22.5L49.5 41L42.5 43L44 37.5Z" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const MeadowCloudsSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-36',
}) => (
  <svg
    viewBox="0 0 600 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M36 74H118C127 74 134 67 134 59C134 51 128 45 120 44C116 33 105 26 93 26C80 26 69 34 66 46C63 45 60 44 56 44C44 44 34 54 34 66C34 70 35 72 36 74Z"
      fill="currentColor"
      opacity="0.07"
    />
    <path
      d="M444 114H542C551 114 558 107 558 99C558 91 552 85 544 84C540 73 529 66 516 66C503 66 492 74 489 86C486 85 482 84 478 84C466 84 456 94 456 106C456 109 442 114 444 114Z"
      fill="currentColor"
      opacity="0.06"
    />
    <path
      d="M270 46H348C355 46 360 41 360 35C360 29 355 24 349 23C346 15 338 10 328 10C318 10 310 16 307 25C305 24 302 24 299 24C290 24 282 31 282 40C282 43 269 46 270 46Z"
      fill="currentColor"
      opacity="0.05"
    />
  </svg>
);

const HILL_PALETTES: Record<
  ColorPalette,
  {
    b1: string;
    b2: string;
    m1: string;
    m2: string;
    f1: string;
    f2: string;
    tree1: string;
    tree2: string;
    tree3: string;
    trunk: string;
    dot1: string;
    dot2: string;
    dot3: string;
  }
> = {
  meadow: {
    b1: '#A6EA6E', b2: '#6CD33D',
    m1: '#77DB47', m2: '#43B61C',
    f1: '#58CD2A', f2: '#389F14',
    tree1: '#3CA817', tree2: '#5BD12E', tree3: '#2E8F10',
    trunk: '#7C4D2B', dot1: '#FEF08A', dot2: '#FFFFFF', dot3: '#FBCFE8',
  },
  ocean: {
    b1: '#BAE6FD', b2: '#7DD3FC',
    m1: '#38BDF8', m2: '#0284C7',
    f1: '#0EA5E9', f2: '#0369A1',
    tree1: '#0D9488', tree2: '#2DD4BF', tree3: '#0F766E',
    trunk: '#1E3A5F', dot1: '#E0F2FE', dot2: '#FFFFFF', dot3: '#99F6E4',
  },
  sakura: {
    b1: '#FBCFE8', b2: '#F9A8D4',
    m1: '#F472B6', m2: '#DB2777',
    f1: '#EC4899', f2: '#BE185D',
    tree1: '#F472B6', tree2: '#FBCFE8', tree3: '#DB2777',
    trunk: '#6B3448', dot1: '#FFF1F6', dot2: '#FCE7F3', dot3: '#FDE68A',
  },
  sunset: {
    b1: '#FDE68A', b2: '#FDBA74',
    m1: '#FB923C', m2: '#EA580C',
    f1: '#F97316', f2: '#C2410C',
    tree1: '#C2410C', tree2: '#FB923C', tree3: '#9A3412',
    trunk: '#5C2610', dot1: '#FEF08A', dot2: '#FFEDD5', dot3: '#FDE68A',
  },
  cosmic: {
    b1: '#DDD6FE', b2: '#A78BFA',
    m1: '#8B5CF6', m2: '#6D28D9',
    f1: '#7C3AED', f2: '#4C1D95',
    tree1: '#5B21B6', tree2: '#8B5CF6', tree3: '#3B0764',
    trunk: '#2E1065', dot1: '#FEF08A', dot2: '#EDE9FE', dot3: '#C4B5FD',
  },
  monochrome: {
    b1: '#D4D4D8', b2: '#A1A1AA',
    m1: '#71717A', m2: '#3F3F46',
    f1: '#27272A', f2: '#18181B',
    tree1: '#3F3F46', tree2: '#71717A', tree3: '#18181B',
    trunk: '#111113', dot1: '#FFFFFF', dot2: '#E4E4E7', dot3: '#A1A1AA',
  },
};

export const MeadowHillsSvg: React.FC<{ className?: string; palette?: ColorPalette }> = ({
  className = 'w-full h-28',
  palette = 'meadow',
}) => {
  const uid = useId();
  const h = HILL_PALETTES[palette];
  return (
    <svg
      viewBox="0 0 600 124"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${uid}-back`} x1="300" y1="30" x2="300" y2="124" gradientUnits="userSpaceOnUse">
          <stop stopColor={h.b1} stopOpacity="0.48" />
          <stop offset="1" stopColor={h.b2} stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${uid}-mid`} x1="300" y1="50" x2="300" y2="124" gradientUnits="userSpaceOnUse">
          <stop stopColor={h.m1} stopOpacity="0.65" />
          <stop offset="1" stopColor={h.m2} stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="300" y1="74" x2="300" y2="124" gradientUnits="userSpaceOnUse">
          <stop stopColor={h.f1} stopOpacity="0.85" />
          <stop offset="1" stopColor={h.f2} stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Layered Rolling Scenic Hills / Swells */}
      <path d="M0 72C125 32 255 30 375 62C472 88 548 54 600 38V124H0V72Z" fill={`url(#${uid}-back)`} />
      <path d="M0 86C145 52 295 58 438 84C512 96 564 80 600 68V124H0V86Z" fill={`url(#${uid}-mid)`} />
      <path d="M0 102C180 80 390 88 600 106V124H0V102Z" fill={`url(#${uid}-front)`} />

      {/* Palette-Themed Landscape Silhouettes */}
      {palette === 'ocean' ? (
        <>
          {/* Cute Coastal Lighthouse on right swell */}
          <rect x="522" y="34" width="12" height="32" rx="2" fill="#FFFFFF" />
          <rect x="522" y="42" width="12" height="6" fill="#0284C7" />
          <rect x="522" y="54" width="12" height="6" fill="#0284C7" />
          <path d="M520 34L528 24L536 34H520Z" fill="#0369A1" />
          <circle cx="528" cy="30" r="3" fill="#FDE047" />
          {/* Little Sailboat on left wave */}
          <path d="M44 68H72L67 75H49L44 68Z" fill="#0C4A6E" />
          <path d="M56 67V47L69 67H56Z" fill="#FFFFFF" />
          <path d="M54 67V52L46 67H54Z" fill="#BAE6FD" />
        </>
      ) : palette === 'cosmic' ? (
        <>
          {/* Starlight Pine Trees & Twinkling Stars */}
          <path d="M528 26L544 62H512L528 26Z" fill={h.tree1} />
          <path d="M528 40L548 74H508L528 40Z" fill={h.tree3} />
          <path d="M58 42L70 72H46L58 42Z" fill={h.tree1} />
          <path d="M180 32L181.5 36L185.5 37.5L181.5 39L180 43L178.5 39L174.5 37.5L178.5 36L180 32Z" fill="#FEF08A" />
          <path d="M412 24L413.2 27.5L416.7 28.7L413.2 30L412 33.5L410.8 30L407.3 28.7L410.8 27.5L412 24Z" fill="#FEF08A" />
        </>
      ) : palette === 'monochrome' ? (
        <>
          {/* Sumi-e Ink Bamboo Grove, Serene Pine & Silver Moon */}
          <circle cx="448" cy="28" r="11" fill="#F4F4F5" opacity="0.72" />
          <rect x="524" y="24" width="4" height="52" rx="2" fill={h.tree3} />
          <rect x="536" y="34" width="3.5" height="44" rx="1.75" fill={h.tree1} />
          <path d="M526 34C517 31 513 27 516 24C522 25 526 29 526 34Z" fill={h.tree1} />
          <path d="M528 42C537 39 542 35 539 32C533 33 529 37 528 42Z" fill={h.tree2} />
          <path d="M539 48C547 45 552 42 549 39C544 40 540 44 539 48Z" fill={h.tree1} />
          <path d="M58 40L71 72H45L58 40Z" fill={h.tree1} />
          <path d="M58 52L74 82H42L58 52Z" fill={h.tree3} />
        </>
      ) : (
        <>
          {/* Stylized Meadow / Sakura / Savanna Trees */}
          <rect x="526" y="48" width="8" height="28" rx="3" fill={h.trunk} />
          <circle cx="530" cy="39" r="17" fill={h.tree1} />
          <circle cx="542" cy="45" r="12.5" fill={h.tree2} />
          <circle cx="518" cy="46" r="11.5" fill={h.tree3} />
          <circle cx="527" cy="33" r="5" fill={h.dot1} opacity="0.4" />

          <rect x="54" y="60" width="6.5" height="20" rx="3" fill={h.trunk} />
          <circle cx="57" cy="52" r="13" fill={h.tree1} />
          <circle cx="67" cy="57" r="9.5" fill={h.tree2} />
          <circle cx="48" cy="57" r="8.5" fill={h.tree3} />
        </>
      )}

      {/* Wildflowers / Petals / Seafoam / Stars */}
      <circle cx="152" cy="96" r="2.8" fill={h.dot1} />
      <circle cx="164" cy="101" r="2.2" fill={h.dot2} opacity="0.85" />
      <circle cx="428" cy="98" r="2.6" fill={h.dot1} />
      <circle cx="442" cy="93" r="2.2" fill={h.dot3} />
    </svg>
  );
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
          {/* Architectural dot grid + crisp hard-offset card */}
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
          {/* Borderless tonal surface + pillowy M3 pill */}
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
          {/* Soft refracted backdrop glow + frosted specular glass card */}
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
          {/* Flat archival paper + hairline rule + serif Aa */}
          <rect x="2" y="2" width="84" height="40" rx="5" fill="var(--color-paper)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="9" y="7" width="70" height="30" rx="4" fill="var(--color-paper-2)" stroke="var(--color-ink)" strokeOpacity="0.22" strokeWidth="1" />
          <text x="15" y="24" fill="var(--color-ink)" fontSize="14" fontWeight="600" fontFamily="Georgia, serif">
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
          {/* Soft rounded Studio card + tactile 3D bottom-ledge button */}
          <rect x="2" y="2" width="84" height="40" rx="12" fill="var(--color-paper)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="9" y="8" width="70" height="28" rx="10" fill="var(--color-paper-2)" stroke="var(--color-rule)" strokeWidth="1" />
          <rect x="16" y="14.5" width="22" height="4.2" rx="2.1" fill="var(--color-ink)" opacity="0.85" />
          <rect x="16" y="22" width="15" height="2.8" rx="1.4" fill="var(--color-muted)" opacity="0.55" />
          <rect x="48" y="16.5" width="24" height="11.5" rx="5.75" fill="var(--btn-edge)" />
          <rect x="48" y="14.5" width="24" height="11" rx="5.5" fill="var(--color-accent)" />
        </svg>
      );
  }
};
