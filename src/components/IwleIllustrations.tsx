import React from 'react';

/**
 * Custom offline-first studio vector illustrations for IWLE (I Wanna Learn English)
 * Botanical Meadow & Sprout Mascot visual language — layered gradients, crisp at any DPI, zero network calls.
 */

export const IwleLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="iwleLogoBg" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
        <stop stopColor="#5BE02F" />
        <stop offset="1" stopColor="#2E9611" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="12" fill="url(#iwleLogoBg)" />
    <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11.25" stroke="white" strokeOpacity="0.28" strokeWidth="1.5" />
    {/* Mini sprout */}
    <path d="M20 13V9.5" stroke="#D9F99D" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M20 11C16.5 10.5 14 8.2 15 6.2C18 6.2 20.2 8.5 20 11Z" fill="#ECFCCB" />
    <path d="M20 10.5C23.5 9.8 26 7.8 25 5.8C22 5.8 19.8 8.2 20 10.5Z" fill="#BEF264" />
    {/* Rounded face badge */}
    <rect x="9" y="14" width="22" height="17" rx="8.5" fill="#FFFFFF" />
    <circle cx="15.5" cy="22" r="2.2" fill="#143916" />
    <circle cx="24.5" cy="22" r="2.2" fill="#143916" />
    <circle cx="16.2" cy="21.2" r="0.7" fill="#FFFFFF" />
    <circle cx="25.2" cy="21.2" r="0.7" fill="#FFFFFF" />
    <path d="M17.8 26C19 27.6 21 27.6 22.2 26" stroke="#143916" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const IwleMascot: React.FC<{ className?: string; mood?: 'cheer' | 'peek' }> = ({
  className = 'w-16 h-16',
  mood = 'peek',
}) => (
  <svg
    viewBox="0 0 120 114"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="mascotHood" x1="60" y1="20" x2="60" y2="92" gradientUnits="userSpaceOnUse">
        <stop stopColor="#60DC33" />
        <stop offset="0.65" stopColor="#43B61C" />
        <stop offset="1" stopColor="#2F9411" />
      </linearGradient>
      <linearGradient id="mascotLeafL" x1="48" y1="4" x2="60" y2="16" gradientUnits="userSpaceOnUse">
        <stop stopColor="#94F765" />
        <stop offset="1" stopColor="#49C31F" />
      </linearGradient>
      <linearGradient id="mascotLeafR" x1="72" y1="3" x2="60" y2="15" gradientUnits="userSpaceOnUse">
        <stop stopColor="#72E544" />
        <stop offset="1" stopColor="#35A214" />
      </linearGradient>
      <radialGradient id="mascotFace" cx="0.5" cy="0.35" r="0.7">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#F5F3EC" />
      </radialGradient>
    </defs>

    {/* Sprout on top */}
    <path d="M60 24C60 16 60 11 60 11" stroke="#399E17" strokeWidth="4" strokeLinecap="round" />
    <path d="M60 14.5C52.5 13.5 47 8.5 49.5 4C56 4 61 9 60 14.5Z" fill="url(#mascotLeafL)" />
    <path d="M60 13.5C67.5 11.5 73 7 71.5 3C65 3 60 8 60 13.5Z" fill="url(#mascotLeafR)" />

    {/* Frog hood ears */}
    <circle cx="33" cy="31" r="14.5" fill="url(#mascotHood)" />
    <circle cx="87" cy="31" r="14.5" fill="url(#mascotHood)" />
    <circle cx="33" cy="31" r="8" fill="#F9FFF6" />
    <circle cx="87" cy="31" r="8" fill="#F9FFF6" />
    <circle cx="34.5" cy="31" r="4.2" fill="#153516" />
    <circle cx="85.5" cy="31" r="4.2" fill="#153516" />
    <circle cx="36" cy="29.3" r="1.5" fill="#FFFFFF" />
    <circle cx="87" cy="29.3" r="1.5" fill="#FFFFFF" />

    {/* Hood head with subtle drop rim */}
    <rect x="20" y="24" width="80" height="67" rx="33.5" fill="url(#mascotHood)" />
    <path d="M35 31.5C47 26.5 73 26.5 85 31.5" stroke="#A6F783" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

    {/* Rosy ear puffs */}
    <ellipse cx="24.5" cy="63" rx="6.5" ry="11.5" fill="#F9A8BC" />
    <ellipse cx="95.5" cy="63" rx="6.5" ry="11.5" fill="#F9A8BC" />
    <ellipse cx="24" cy="60" rx="2.5" ry="4.5" fill="#FFD1DD" opacity="0.7" />
    <ellipse cx="95" cy="60" rx="2.5" ry="4.5" fill="#FFD1DD" opacity="0.7" />

    {/* Inner cream face */}
    <rect x="29" y="38" width="62" height="45" rx="22.5" fill="url(#mascotFace)" />

    {/* Warm blush cheeks */}
    <ellipse cx="41.5" cy="67.5" rx="6" ry="3.4" fill="#FBB6CE" opacity="0.75" />
    <ellipse cx="78.5" cy="67.5" rx="6" ry="3.4" fill="#FBB6CE" opacity="0.75" />

    {/* Expressive glossy eyes */}
    <circle cx="48" cy="58" r="4.7" fill="#153516" />
    <circle cx="72" cy="58" r="4.7" fill="#153516" />
    <circle cx="49.6" cy="56.3" r="1.6" fill="#FFFFFF" />
    <circle cx="73.6" cy="56.3" r="1.6" fill="#FFFFFF" />
    <circle cx="46.5" cy="60.2" r="0.8" fill="#FFFFFF" opacity="0.6" />
    <circle cx="70.5" cy="60.2" r="0.8" fill="#FFFFFF" opacity="0.6" />

    {/* Cheerful smile */}
    <path
      d={mood === 'cheer' ? 'M52.5 66.5C55.5 73.5 64.5 73.5 67.5 66.5' : 'M54.5 68C57.5 72.5 62.5 72.5 65.5 68'}
      stroke="#153516"
      strokeWidth="3.2"
      strokeLinecap="round"
    />

    {/* Soft cast shadow under paws */}
    <ellipse cx="36" cy="101" rx="11" ry="3.2" fill="#153A16" opacity="0.16" />
    <ellipse cx="84" cy="101" rx="11" ry="3.2" fill="#153A16" opacity="0.16" />

    {/* Little paws resting on edge */}
    <ellipse cx="36" cy="94" rx="11.5" ry="8" fill="#52CE26" />
    <ellipse cx="84" cy="94" rx="11.5" ry="8" fill="#52CE26" />
    <ellipse cx="36" cy="92.5" rx="6" ry="3.4" fill="#A9F38B" opacity="0.55" />
    <ellipse cx="84" cy="92.5" rx="6" ry="3.4" fill="#A9F38B" opacity="0.55" />
  </svg>
);

export const ConversationSceneSvg: React.FC<{ className?: string }> = ({
  className = 'w-28 h-24',
}) => (
  <svg
    viewBox="0 0 162 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id="convHalo" cx="0.5" cy="0.6" r="0.55">
        <stop stopColor="#8BF058" stopOpacity="0.28" />
        <stop offset="1" stopColor="#8BF058" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="shirtPink" x1="48" y1="84" x2="48" y2="128" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FB7185" />
        <stop offset="1" stopColor="#E11D48" />
      </linearGradient>
      <linearGradient id="shirtGold" x1="112" y1="84" x2="112" y2="128" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBBF24" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>

    {/* Ambient warm glow */}
    <circle cx="82" cy="76" r="56" fill="url(#convHalo)" />

    {/* Elevated Speech Bubble */}
    <rect x="65" y="12" width="46" height="30" rx="15" fill="#102C11" opacity="0.28" />
    <rect x="64" y="9" width="46" height="30" rx="15" fill="#FFFFFF" />
    <path d="M77 37L70 46L85 39Z" fill="#FFFFFF" />
    <circle cx="77" cy="24" r="3.2" fill="#183F1A" />
    <circle cx="87" cy="24" r="3.2" fill="#43B61C" />
    <circle cx="97" cy="24" r="3.2" fill="#183F1A" />

    {/* Left speaker */}
    <path d="M20 116C20 94 33 84 48 84C63 84 76 94 76 116V128H20V116Z" fill="url(#shirtPink)" />
    <path d="M40 84C42 91 54 91 56 84" fill="#FBC9A4" />
    <path d="M29 58C29 41 38 33 48 33C58 33 67 41 67 58V69H29V58Z" fill="#2A1C19" />
    <circle cx="48" cy="60" r="17.5" fill="#FBC9A4" />
    <path d="M30.5 54C36 44.5 56 44 65.5 55C63.5 40.5 56 35.5 48 35.5C38 35.5 30.5 43.5 30.5 54Z" fill="#2A1C19" />
    <ellipse cx="38" cy="64" rx="3" ry="1.8" fill="#F472B6" opacity="0.45" />
    <ellipse cx="58" cy="64" rx="3" ry="1.8" fill="#F472B6" opacity="0.45" />
    <circle cx="43" cy="60" r="2.3" fill="#1B2A1C" />
    <circle cx="53" cy="60" r="2.3" fill="#1B2A1C" />
    <path d="M44 67.5C46 70.5 50 70.5 52 67.5" stroke="#1B2A1C" strokeWidth="2.2" strokeLinecap="round" />

    {/* Right speaker */}
    <path d="M84 116C84 94 97 84 112 84C127 84 140 94 140 116V128H84V116Z" fill="url(#shirtGold)" />
    <path d="M104 84C106 91 118 91 120 84" fill="#F5BA90" />
    <circle cx="112" cy="60" r="17.5" fill="#F5BA90" />
    <path d="M94.5 57C94.5 42.5 103.5 35 113 35C123 35 129.5 43.5 129.5 57C123 48.5 106 48.5 94.5 57Z" fill="#1E2520" />
    <ellipse cx="102" cy="64" rx="3" ry="1.8" fill="#FB923C" opacity="0.4" />
    <ellipse cx="122" cy="64" rx="3" ry="1.8" fill="#FB923C" opacity="0.4" />
    <circle cx="107" cy="60" r="2.3" fill="#1B2A1C" />
    <circle cx="117" cy="60" r="2.3" fill="#1B2A1C" />
    <path d="M108 67.5C110 70.5 114 70.5 116 67.5" stroke="#1B2A1C" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const GoalRewardBoxSvg: React.FC<{ className?: string; reached?: boolean }> = ({
  className = 'w-14 h-14',
  reached = false,
}) => (
  <svg
    viewBox="0 0 68 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id="rewardGlow" cx="0.5" cy="0.5" r="0.5">
        <stop stopColor={reached ? '#86EFAC' : '#FDE68A'} stopOpacity="0.95" />
        <stop offset="1" stopColor={reached ? '#86EFAC' : '#FDE68A'} stopOpacity="0" />
      </radialGradient>
      <linearGradient id="boxBody" x1="34" y1="28" x2="34" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4BC820" />
        <stop offset="1" stopColor="#2E9411" />
      </linearGradient>
    </defs>

    <circle cx="34" cy="34" r="30" fill="url(#rewardGlow)" />
    {/* Tiny sparkles */}
    <path d="M15 20L16.5 16L18 20L22 21.5L18 23L16.5 27L15 23L11 21.5L15 20Z" fill="#FBBF24" />
    <path d="M52 14L53 11L54 14L57 15L54 16L53 19L52 16L49 15L52 14Z" fill="#F59E0B" />
    {/* Sparkling coins above */}
    <circle cx="24" cy="17" r="4.8" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
    <circle cx="36" cy="12" r="5.3" fill="#FDE047" stroke="#D97706" strokeWidth="1.5" />
    <circle cx="46" cy="19" r="4.3" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
    {/* Gift / Treasure box */}
    <rect x="16" y="29" width="36" height="26" rx="7" fill="url(#boxBody)" />
    <rect x="13" y="24" width="42" height="9.5" rx="4.5" fill="#63DE35" />
    <rect x="13" y="24" width="42" height="2" rx="1" fill="#B7F99B" opacity="0.7" />
    <rect x="31" y="24" width="6" height="31" fill="#FBBF24" />
    <rect x="16" y="38" width="36" height="5" fill="#FBBF24" opacity="0.92" />
  </svg>
);

export const QuickPracticeTileArt: React.FC<{
  kind: 'vocab' | 'shadowing' | 'dialogue' | 'reading' | 'builder' | 'writing';
}> = ({ kind }) => {
  switch (kind) {
    case 'vocab':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-14 h-12" aria-hidden="true">
          <rect x="10" y="12" width="36" height="35" rx="9" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="2" />
          <rect x="25" y="7" width="37" height="38" rx="10" fill="#2563EB" />
          <rect x="25" y="7" width="37" height="38" rx="10" fill="white" fillOpacity="0.12" />
          <text x="33" y="32" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            Aa
          </text>
        </svg>
      );
    case 'shadowing':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-14 h-12" aria-hidden="true">
          <path d="M18 32V26C18 16 26 9 36 9C46 9 54 16 54 26V32" stroke="#EA580C" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="12" y="27" width="11" height="19" rx="5.5" fill="#FB923C" />
          <rect x="49" y="27" width="11" height="19" rx="5.5" fill="#FB923C" />
          <path d="M29 34V40M36 29V45M43 34V40" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'dialogue':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-14 h-12" aria-hidden="true">
          <rect x="8" y="8" width="38" height="26" rx="12" fill="#7C3AED" />
          <path d="M17 34L13 42L25 34Z" fill="#7C3AED" />
          <rect x="26" y="22" width="38" height="24" rx="12" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="38" cy="34" r="2.6" fill="#7C3AED" />
          <circle cx="45" cy="34" r="2.6" fill="#A78BFA" />
          <circle cx="52" cy="34" r="2.6" fill="#7C3AED" />
        </svg>
      );
    case 'reading':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-14 h-12" aria-hidden="true">
          <path d="M10 14C10 11 13 9 16 9H34V46H16C13 46 10 44 10 41V14Z" fill="#059669" />
          <path d="M62 14C62 11 59 9 56 9H38V46H56C59 46 62 44 62 41V14Z" fill="#34D399" />
          <path d="M17 19H28M17 26H28M17 33H25" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M44 19H55M44 26H55M44 33H52" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'builder':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-14 h-12" aria-hidden="true">
          <rect x="8" y="10" width="24" height="16" rx="6" fill="#43B61C" />
          <rect x="38" y="10" width="26" height="16" rx="6" fill="#84CC16" />
          <rect x="16" y="31" width="40" height="16" rx="6" fill="#153A16" />
          <path d="M24 39H48" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'writing':
      return (
        <svg viewBox="0 0 72 56" fill="none" className="w-14 h-12" aria-hidden="true">
          <rect x="14" y="8" width="34" height="40" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <path d="M22 19H40M22 27H38M22 35H32" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M44 38L57 18L63 22L50 42L43 44L44 38Z" fill="#D97706" />
          <path d="M57 18L63 22L60.5 25.8L54.5 21.8L57 18Z" fill="#FBBF24" />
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
    {/* Left soft cloud */}
    <path
      d="M36 74H118C127 74 134 67 134 59C134 51 128 45 120 44C116 33 105 26 93 26C80 26 69 34 66 46C63 45 60 44 56 44C44 44 34 54 34 66C34 70 35 72 36 74Z"
      fill="currentColor"
      opacity="0.07"
    />
    {/* Right soft cloud */}
    <path
      d="M444 114H542C551 114 558 107 558 99C558 91 552 85 544 84C540 73 529 66 516 66C503 66 492 74 489 86C486 85 482 84 478 84C466 84 456 94 456 106C456 109 442 114 444 114Z"
      fill="currentColor"
      opacity="0.06"
    />
    {/* Upper delicate mist cloud */}
    <path
      d="M270 46H348C355 46 360 41 360 35C360 29 355 24 349 23C346 15 338 10 328 10C318 10 310 16 307 25C305 24 302 24 299 24C290 24 282 31 282 40C282 43 269 46 270 46Z"
      fill="currentColor"
      opacity="0.05"
    />
  </svg>
);

export const MeadowHillsSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-28' }) => (
  <svg
    viewBox="0 0 600 124"
    fill="none"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="hillBack" x1="300" y1="30" x2="300" y2="124" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A6EA6E" stopOpacity="0.48" />
        <stop offset="1" stopColor="#6CD33D" stopOpacity="0.35" />
      </linearGradient>
      <linearGradient id="hillMid" x1="300" y1="50" x2="300" y2="124" gradientUnits="userSpaceOnUse">
        <stop stopColor="#77DB47" stopOpacity="0.65" />
        <stop offset="1" stopColor="#43B61C" stopOpacity="0.82" />
      </linearGradient>
      <linearGradient id="hillFront" x1="300" y1="74" x2="300" y2="124" gradientUnits="userSpaceOnUse">
        <stop stopColor="#58CD2A" stopOpacity="0.85" />
        <stop offset="1" stopColor="#389F14" stopOpacity="0.95" />
      </linearGradient>
    </defs>

    {/* Back hill */}
    <path d="M0 72C125 32 255 30 375 62C472 88 548 54 600 38V124H0V72Z" fill="url(#hillBack)" />
    {/* Mid hill */}
    <path d="M0 86C145 52 295 58 438 84C512 96 564 80 600 68V124H0V86Z" fill="url(#hillMid)" />
    {/* Front meadow swell */}
    <path d="M0 102C180 80 390 88 600 106V124H0V102Z" fill="url(#hillFront)" />

    {/* Playful meadow trees */}
    <rect x="526" y="48" width="8" height="28" rx="3" fill="#7C4D2B" />
    <circle cx="530" cy="39" r="17" fill="#3CA817" />
    <circle cx="542" cy="45" r="12.5" fill="#5BD12E" />
    <circle cx="518" cy="46" r="11.5" fill="#2E8F10" />
    <circle cx="527" cy="33" r="5" fill="#8BF062" opacity="0.45" />

    <rect x="54" y="60" width="6.5" height="20" rx="3" fill="#7C4D2B" />
    <circle cx="57" cy="52" r="13" fill="#46BE1D" />
    <circle cx="67" cy="57" r="9.5" fill="#6BE03B" />
    <circle cx="48" cy="57" r="8.5" fill="#329412" />

    {/* Tiny wildflower accents */}
    <circle cx="152" cy="96" r="2.8" fill="#FEF08A" />
    <circle cx="164" cy="101" r="2.2" fill="#FFFFFF" opacity="0.85" />
    <circle cx="428" cy="98" r="2.6" fill="#FEF08A" />
    <circle cx="442" cy="93" r="2.2" fill="#FBCFE8" />
  </svg>
);
