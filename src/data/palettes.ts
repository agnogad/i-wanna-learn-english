import type { ColorPalette, UiStyle } from '../types';

export interface PaletteDefinition {
  id: ColorPalette;
  name: string;
  companion: string;
  species: string;
  description: string;
  swatch: string;
  swatchSoft: string;
  heroSwatch: string;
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
    name: 'Meadow',
    companion: 'Sprout',
    species: 'Leafy Frog',
    description: 'Calm botanical sage & matte pine',
    swatch: '#1f7a53',
    swatchSoft: '#e4f0ea',
    heroSwatch: '#183026',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    companion: 'Pip',
    species: 'Lagoon Otter',
    description: 'Quiet coastal slate & sea-glass blue',
    swatch: '#236b99',
    swatchSoft: '#e4eff6',
    heroSwatch: '#162838',
  },
  {
    id: 'sakura',
    name: 'Sakura',
    companion: 'Mochi',
    species: 'Blossom Bunny',
    description: 'Soft dusty rose & muted velvet plum',
    swatch: '#a8446c',
    swatchSoft: '#f4e8ee',
    heroSwatch: '#311b26',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    companion: 'Foxy',
    species: 'Amber Fox',
    description: 'Warm sandstone terracotta & roasted umber',
    swatch: '#b85c28',
    swatchSoft: '#f5eae2',
    heroSwatch: '#332016',
  },
  {
    id: 'cosmic',
    name: 'Cosmic',
    companion: 'Luna',
    species: 'Starlight Cat',
    description: 'Quiet twilight indigo & soft iris',
    swatch: '#5b4db0',
    swatchSoft: '#eceaf6',
    heroSwatch: '#1f1b36',
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    companion: 'Noir',
    species: 'Ink Panda',
    description: 'Soft charcoal, archival paper & neutral gray',
    swatch: '#27272a',
    swatchSoft: '#ececef',
    heroSwatch: '#18181b',
  },
];

export const VALID_PALETTES: ColorPalette[] = COLOR_PALETTES.map((p) => p.id);

export function getPaletteMeta(palette: ColorPalette): PaletteDefinition {
  return COLOR_PALETTES.find((p) => p.id === palette) ?? COLOR_PALETTES[0];
}

export const UI_STYLES: UiStyleDefinition[] = [
  {
    id: 'default',
    name: 'Default',
    tagline: 'Studio 3D',
    description: 'Soft curves & tactile 3D buttons',
  },
  {
    id: 'sharply',
    name: 'Sharply',
    tagline: 'Swiss Precision',
    description: 'Razor corners, crisp lines & hard ink offsets',
  },
  {
    id: 'materialyou',
    name: 'Material You',
    tagline: 'M3 Tonal',
    description: 'Borderless pastel tonal surfaces & pill geometry',
  },
  {
    id: 'apple',
    name: 'Apple',
    tagline: 'Liquid Glass',
    description: 'Frosted translucent glass, specular edges & SF type',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    tagline: 'Print Serif',
    description: 'Classic serif display, flat archival paper & fine rules',
  },
];

export const VALID_UI_STYLES: UiStyle[] = UI_STYLES.map((s) => s.id);

export function getUiStyleMeta(style?: UiStyle): UiStyleDefinition {
  return UI_STYLES.find((s) => s.id === style) ?? UI_STYLES[0];
}
