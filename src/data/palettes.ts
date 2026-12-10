import type { ColorPalette, UiStyle } from '../types';

export interface PaletteDefinition {
  id: ColorPalette;
  name: string;
  subtitle: string;
  description: string;
  swatch: string;
  swatchSoft: string;
  heroSwatch: string;
  surfaceSwatch: string;
}

export interface UiStyleDefinition {
  id: UiStyle;
  name: string;
  tagline: string;
  description: string;
}

export const COLOR_PALETTES: PaletteDefinition[] = [
  {
    id: 'meadow',
    name: 'Botanical',
    subtitle: 'Sage & Pine',
    description: 'Calm botanical sage & matte pine',
    swatch: '#1f7a53',
    swatchSoft: '#e4f0ea',
    heroSwatch: '#183026',
    surfaceSwatch: '#f6f7f5',
  },
  {
    id: 'ocean',
    name: 'Coastal',
    subtitle: 'Slate Blue',
    description: 'Quiet coastal slate & deep maritime blue',
    swatch: '#236b99',
    swatchSoft: '#e4eff6',
    heroSwatch: '#162838',
    surfaceSwatch: '#f5f7f9',
  },
  {
    id: 'sakura',
    name: 'Rosewood',
    subtitle: 'Muted Plum',
    description: 'Dusty rosewood & understated velvet plum',
    swatch: '#a8446c',
    swatchSoft: '#f4e8ee',
    heroSwatch: '#311b26',
    surfaceSwatch: '#f9f6f7',
  },
  {
    id: 'sunset',
    name: 'Sandstone',
    subtitle: 'Warm Umber',
    description: 'Warm sandstone terracotta & roasted umber',
    swatch: '#b85c28',
    swatchSoft: '#f5eae2',
    heroSwatch: '#332016',
    surfaceSwatch: '#f9f7f4',
  },
  {
    id: 'cosmic',
    name: 'Indigo',
    subtitle: 'Twilight Ink',
    description: 'Quiet twilight indigo & muted iris',
    swatch: '#5b4db0',
    swatchSoft: '#eceaf6',
    heroSwatch: '#1f1b36',
    surfaceSwatch: '#f6f6f9',
  },
  {
    id: 'monochrome',
    name: 'Archival',
    subtitle: 'Graphite Mono',
    description: 'Charcoal ink, archival paper & neutral gray',
    swatch: '#27272a',
    swatchSoft: '#ececef',
    heroSwatch: '#18181b',
    surfaceSwatch: '#f7f7f8',
  },
];

export const VALID_PALETTES: ColorPalette[] = COLOR_PALETTES.map((p) => p.id);

export function getPaletteMeta(palette: ColorPalette): PaletteDefinition {
  return COLOR_PALETTES.find((p) => p.id === palette) ?? COLOR_PALETTES[0];
}

export const UI_STYLES: UiStyleDefinition[] = [
  {
    id: 'default',
    name: 'Studio',
    tagline: 'Balanced',
    description: 'Clean SF Pro typography, matte surfaces & crisp borders',
  },
  {
    id: 'sharply',
    name: 'Swiss',
    tagline: 'Precision',
    description: 'Sharp architectural corners, crisp lines & ink offsets',
  },
  {
    id: 'materialyou',
    name: 'Tonal',
    tagline: 'Soft M3',
    description: 'Borderless pastel tonal surfaces & smooth geometry',
  },
  {
    id: 'apple',
    name: 'Glass',
    tagline: 'Translucent',
    description: 'Frosted translucent surfaces, specular edges & system type',
  },
  {
    id: 'editorial',
    name: 'Print',
    tagline: 'Archival',
    description: 'Classic journal typography, flat paper & fine rules',
  },
];

export const VALID_UI_STYLES: UiStyle[] = UI_STYLES.map((s) => s.id);

export function getUiStyleMeta(style?: UiStyle): UiStyleDefinition {
  return UI_STYLES.find((s) => s.id === style) ?? UI_STYLES[0];
}
