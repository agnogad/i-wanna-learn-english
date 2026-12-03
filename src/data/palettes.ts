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
    description: 'Sunlit botanical greens & forest hero',
    swatch: '#43b61c',
    swatchSoft: '#e5f7dc',
    heroSwatch: '#133614',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    companion: 'Pip',
    species: 'Lagoon Otter',
    description: 'Coastal cerulean & deep lagoon tones',
    swatch: '#0284c7',
    swatchSoft: '#e0f2fe',
    heroSwatch: '#0c2944',
  },
  {
    id: 'sakura',
    name: 'Sakura',
    companion: 'Mochi',
    species: 'Blossom Bunny',
    description: 'Spring cherry blossom & velvet plum',
    swatch: '#db2777',
    swatchSoft: '#fce7f3',
    heroSwatch: '#4a122a',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    companion: 'Foxy',
    species: 'Amber Fox',
    description: 'Warm honey amber & terracotta dusk',
    swatch: '#ea580c',
    swatchSoft: '#ffedd5',
    heroSwatch: '#451a08',
  },
  {
    id: 'cosmic',
    name: 'Cosmic',
    companion: 'Luna',
    species: 'Starlight Cat',
    description: 'Starlit indigo & soft twilight lavender',
    swatch: '#7c3aed',
    swatchSoft: '#ede9fe',
    heroSwatch: '#21124a',
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    companion: 'Noir',
    species: 'Ink Panda',
    description: 'Pure black, crisp white & editorial graphite',
    swatch: '#27272a',
    swatchSoft: '#ececef',
    heroSwatch: '#111113',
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
