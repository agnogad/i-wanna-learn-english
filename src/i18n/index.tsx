import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Level, UiLanguage, UiLanguagePreference } from '../types';
import { TRANSLATIONS, type TranslationKey } from './translations';

export const UI_LANG_STORAGE_KEY = 'iwle_ui_lang';

export const SUPPORTED_LANGUAGES: {
  id: UiLanguage;
  code: string;
  nativeLabel: string;
  englishLabel: string;
}[] = [
  { id: 'tr', code: 'TR', nativeLabel: 'Türkçe', englishLabel: 'Turkish' },
  { id: 'en', code: 'EN', nativeLabel: 'English', englishLabel: 'English' },
  { id: 'ru', code: 'RU', nativeLabel: 'Русский', englishLabel: 'Russian' },
];

export function isUiLanguage(val: unknown): val is UiLanguage {
  return val === 'en' || val === 'tr' || val === 'ru';
}

export function isUiLanguagePreference(val: unknown): val is UiLanguagePreference {
  return val === 'auto' || isUiLanguage(val);
}

/**
 * Detect browser/device language from navigator.languages / navigator.language.
 * Supports Turkish ('tr'), Russian ('ru'), and English ('en').
 * Falls back strictly to English ('en') if the browser/device language is unsupported.
 */
export function detectBrowserLanguage(): UiLanguage {
  if (typeof navigator === 'undefined') return 'en';

  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (typeof navigator.language === 'string' && navigator.language) {
    candidates.push(navigator.language);
  }

  for (const tag of candidates) {
    const primary = tag.toLowerCase().trim().split(/[-_]/)[0];
    if (primary === 'tr') return 'tr';
    if (primary === 'ru') return 'ru';
    if (primary === 'en') return 'en';
  }

  return 'en';
}

export function getInitialLanguagePreference(): UiLanguagePreference {
  try {
    const saved = localStorage.getItem(UI_LANG_STORAGE_KEY);
    if (isUiLanguagePreference(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'auto';
}

export function resolveLanguage(pref: UiLanguagePreference, detected: UiLanguage): UiLanguage {
  return pref === 'auto' ? detected : pref;
}

export function getLanguageNativeName(lang: UiLanguage): string {
  return SUPPORTED_LANGUAGES.find((item) => item.id === lang)?.nativeLabel ?? 'English';
}

interface I18nContextValue {
  lang: UiLanguage;
  preference: UiLanguagePreference;
  detectedLang: UiLanguage;
  setLanguage: (pref: UiLanguagePreference) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  levelLabel: (level: Level | 'all') => string;
  weekdayLabel: (dayIndex: number) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

interface I18nProviderProps {
  preference?: UiLanguagePreference;
  onChangePreference?: (pref: UiLanguagePreference) => void;
  children: React.ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({
  preference: controlledPref,
  onChangePreference,
  children,
}) => {
  const [internalPref, setInternalPref] = useState<UiLanguagePreference>(() =>
    getInitialLanguagePreference()
  );
  const [detectedLang, setDetectedLang] = useState<UiLanguage>(() => detectBrowserLanguage());

  const preference = controlledPref ?? internalPref;
  const lang = resolveLanguage(preference, detectedLang);

  // React to live OS/browser language changes when set to 'auto'
  useEffect(() => {
    const onLanguageChange = () => {
      setDetectedLang(detectBrowserLanguage());
    };
    window.addEventListener('languagechange', onLanguageChange);
    return () => window.removeEventListener('languagechange', onLanguageChange);
  }, []);

  // Sync <html lang="..."> and localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(UI_LANG_STORAGE_KEY, preference);
    } catch {
      // ignore storage errors
    }
  }, [lang, preference]);

  const setLanguage = useCallback(
    (next: UiLanguagePreference) => {
      if (onChangePreference) {
        onChangePreference(next);
      } else {
        setInternalPref(next);
      }
      try {
        localStorage.setItem(UI_LANG_STORAGE_KEY, next);
      } catch {
        // ignore
      }
    },
    [onChangePreference]
  );

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>): string => {
      const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
      let text = dict[key] ?? TRANSLATIONS.en[key] ?? key;
      if (vars) {
        for (const [varKey, value] of Object.entries(vars)) {
          text = text.replace(new RegExp(`\\{${varKey}\\}`, 'g'), String(value));
        }
      }
      return text;
    },
    [lang]
  );

  const levelLabel = useCallback(
    (level: Level | 'all'): string => {
      if (level === 'all') return t('common.allLevels');
      if (level === 'beginner') return t('common.beginner');
      if (level === 'intermediate') return t('common.intermediate');
      return t('common.advanced');
    },
    [t]
  );

  const weekdayLabel = useCallback(
    (dayIndex: number): string => {
      const key = `weekday.${((dayIndex % 7) + 7) % 7}` as TranslationKey;
      return t(key);
    },
    [t]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      preference,
      detectedLang,
      setLanguage,
      t,
      levelLabel,
      weekdayLabel,
    }),
    [lang, preference, detectedLang, setLanguage, t, levelLabel, weekdayLabel]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
