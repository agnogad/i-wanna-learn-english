import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AudioPreferences,
  ColorPalette,
  DailyActivity,
  ExamAttemptRecord,
  PlacementResult,
  ReminderSettings,
  ShadowingLesson,
  UiLanguagePreference,
  UiStyle,
  UserStoreData,
  VocabItem,
  VocabStatus,
} from '../types';
import { setDefaultSpeechPreferences } from '../utils/speech';
import { VALID_PALETTES, VALID_UI_STYLES } from '../data/palettes';
import { getInitialLanguagePreference, isUiLanguagePreference } from '../i18n';

const STORAGE_KEY = 'iwle_local_store_v1';
const LEGACY_STORAGE_KEY = 'lexicona_local_store_v1';
const THEME_KEY = 'iwle_theme';
const LEGACY_THEME_KEY = 'lexicona_theme';
const PALETTE_KEY = 'iwle_palette';
const STYLE_KEY = 'iwle_ui_style';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDateKeyOffset(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysToToday(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY) ?? localStorage.getItem(LEGACY_THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialPalette(): ColorPalette {
  try {
    const saved = localStorage.getItem(PALETTE_KEY) as ColorPalette | null;
    if (saved && VALID_PALETTES.includes(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'meadow';
}

function getInitialUiStyle(): UiStyle {
  try {
    const saved = localStorage.getItem(STYLE_KEY) as UiStyle | null;
    if (saved && VALID_UI_STYLES.includes(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'default';
}

const DEFAULT_CUSTOM_DECKS = ['Personal Deck', 'Work & Business', 'IELTS / Academic', 'Travel'];

function getCurrentWeekKey(): string {
  const now = new Date();
  const date = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function createDefaultStore(): UserStoreData {
  return {
    version: 6,
    theme: getInitialTheme(),
    palette: getInitialPalette(),
    uiStyle: getInitialUiStyle(),
    uiLanguage: getInitialLanguagePreference(),
    audioPrefs: {
      accent: 'en-US',
      rate: 0.95,
      engine: 'browser',
      neuralVoiceId: 'en_US-lessac-medium',
      browserVoiceName: '',
    },
    vocabProgress: {},
    customVocab: [],
    grammarProgress: {},
    grammarNotes: {},
    missedGrammarIds: [],
    missedListeningIds: [],
    mistakeFixedCount: 0,
    customDecks: [...DEFAULT_CUSTOM_DECKS],
    streakFreezes: 1,
    streakFreezeEarnedTier: 0,
    frozenDates: [],
    claimedQuestIds: [],
    completedShadowing: [],
    customShadowing: [],
    completedExercises: [],
    completedReadings: [],
    completedDialogues: [],
    listeningProgress: {},
    writingDrafts: {},
    placementResult: undefined,
    activeStudyPlanId: 'b2-accelerator',
    completedPlanTaskIds: [],
    examHistory: [],
    dailyLog: {},
    reminder: {
      enabled: false,
      time: '19:30',
      days: [1, 2, 3, 4, 5, 6, 0],
      dailyGoalXp: 60,
    },
  };
}

function loadStore(): UserStoreData {
  const fallback = createDefaultStore();
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<UserStoreData>;
    return {
      ...fallback,
      ...parsed,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : fallback.theme,
      palette:
        parsed.palette && VALID_PALETTES.includes(parsed.palette) ? parsed.palette : fallback.palette,
      uiStyle:
        parsed.uiStyle && VALID_UI_STYLES.includes(parsed.uiStyle)
          ? parsed.uiStyle
          : fallback.uiStyle,
      uiLanguage: isUiLanguagePreference(parsed.uiLanguage)
        ? parsed.uiLanguage
        : fallback.uiLanguage,
      audioPrefs: {
        accent: parsed.audioPrefs?.accent === 'en-GB' ? 'en-GB' : 'en-US',
        rate:
          typeof parsed.audioPrefs?.rate === 'number' &&
          parsed.audioPrefs.rate >= 0.6 &&
          parsed.audioPrefs.rate <= 1.3
            ? parsed.audioPrefs.rate
            : 0.95,
        engine: parsed.audioPrefs?.engine === 'neural' ? 'neural' : 'browser',
        neuralVoiceId:
          typeof parsed.audioPrefs?.neuralVoiceId === 'string' && parsed.audioPrefs.neuralVoiceId
            ? parsed.audioPrefs.neuralVoiceId
            : 'en_US-lessac-medium',
        browserVoiceName:
          typeof parsed.audioPrefs?.browserVoiceName === 'string'
            ? parsed.audioPrefs.browserVoiceName
            : '',
      },
      vocabProgress: parsed.vocabProgress ?? {},
      customVocab: Array.isArray(parsed.customVocab) ? parsed.customVocab : [],
      grammarProgress: parsed.grammarProgress ?? {},
      grammarNotes: parsed.grammarNotes ?? {},
      missedGrammarIds: Array.isArray(parsed.missedGrammarIds) ? parsed.missedGrammarIds : [],
      missedListeningIds: Array.isArray(parsed.missedListeningIds) ? parsed.missedListeningIds : [],
      mistakeFixedCount: typeof parsed.mistakeFixedCount === 'number' ? parsed.mistakeFixedCount : 0,
      customDecks:
        Array.isArray(parsed.customDecks) && parsed.customDecks.length > 0
          ? Array.from(new Set(['Personal Deck', ...parsed.customDecks]))
          : [...DEFAULT_CUSTOM_DECKS],
      streakFreezes:
        typeof parsed.streakFreezes === 'number' ? Math.max(0, Math.min(3, parsed.streakFreezes)) : 1,
      streakFreezeEarnedTier:
        typeof parsed.streakFreezeEarnedTier === 'number' ? parsed.streakFreezeEarnedTier : 0,
      frozenDates: Array.isArray(parsed.frozenDates) ? parsed.frozenDates : [],
      claimedQuestIds: Array.isArray(parsed.claimedQuestIds) ? parsed.claimedQuestIds : [],
      completedShadowing: Array.isArray(parsed.completedShadowing) ? parsed.completedShadowing : [],
      customShadowing: Array.isArray(parsed.customShadowing) ? parsed.customShadowing : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      completedReadings: Array.isArray(parsed.completedReadings) ? parsed.completedReadings : [],
      completedDialogues: Array.isArray(parsed.completedDialogues) ? parsed.completedDialogues : [],
      listeningProgress: parsed.listeningProgress ?? {},
      writingDrafts: parsed.writingDrafts ?? {},
      placementResult: parsed.placementResult ?? undefined,
      activeStudyPlanId:
        typeof parsed.activeStudyPlanId === 'string' && parsed.activeStudyPlanId
          ? parsed.activeStudyPlanId
          : fallback.activeStudyPlanId,
      completedPlanTaskIds: Array.isArray(parsed.completedPlanTaskIds)
        ? parsed.completedPlanTaskIds
        : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      dailyLog: parsed.dailyLog ?? {},
      reminder: {
        ...fallback.reminder,
        ...(parsed.reminder ?? {}),
      },
    };
  } catch {
    return fallback;
  }
}

export function useAppStore() {
  const [data, setData] = useState<UserStoreData>(() => loadStore());
  const [activeReminderBanner, setActiveReminderBanner] = useState<string | null>(null);
  const dataRef = useRef<UserStoreData>(data);
  dataRef.current = data;

  // Sync theme, color palette & interface style with <html> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (data.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const activeStyle = data.uiStyle && VALID_UI_STYLES.includes(data.uiStyle) ? data.uiStyle : 'default';
    root.dataset.palette = data.palette;
    root.dataset.style = activeStyle;
    try {
      localStorage.setItem(THEME_KEY, data.theme);
      localStorage.setItem(PALETTE_KEY, data.palette);
      localStorage.setItem(STYLE_KEY, activeStyle);
    } catch {
      // ignore
    }
  }, [data.theme, data.palette, data.uiStyle]);

  // Sync default speech synthesis preferences
  useEffect(() => {
    setDefaultSpeechPreferences(data.audioPrefs);
  }, [data.audioPrefs]);

  // Debounced persist to localStorage (prevents synchronous JSON stringify stutter on every keystroke)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataRef.current));
      } catch {
        // ignore quota errors
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [data]);

  // Guarantee immediate flush if user closes/reloads tab within the 250ms debounce window
  useEffect(() => {
    const flushNow = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataRef.current));
      } catch {
        // ignore quota errors
      }
    };
    window.addEventListener('pagehide', flushNow);
    window.addEventListener('beforeunload', flushNow);
    return () => {
      window.removeEventListener('pagehide', flushNow);
      window.removeEventListener('beforeunload', flushNow);
    };
  }, []);

  // Daily study reminder scheduler (fires browser Notification + in-app toast)
  useEffect(() => {
    if (!data.reminder.enabled) return;

    const checkReminder = () => {
      const now = new Date();
      const today = getTodayKey();
      const dayOfWeek = now.getDay();

      if (!data.reminder.days.includes(dayOfWeek)) return;
      if (data.reminder.lastNotifiedDate === today) return;

      const [targetHour, targetMin] = data.reminder.time.split(':').map(Number);
      if (Number.isNaN(targetHour) || Number.isNaN(targetMin)) return;

      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const targetMinutes = targetHour * 60 + targetMin;

      // Trigger if we are at or past scheduled time today and haven't met daily goal yet
      const todayXp = data.dailyLog[today]?.xp ?? 0;
      if (currentMinutes >= targetMinutes && todayXp < data.reminder.dailyGoalXp) {
        const remaining = data.reminder.dailyGoalXp - todayXp;
        const message = `Time for your daily English session — earn ${remaining} more XP to hit your ${data.reminder.dailyGoalXp} XP goal today.`;

        setActiveReminderBanner(message);

        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification('IWLE — Daily Reminder', {
              body: message,
              icon: '/pwa-192x192.png',
              tag: `iwle-reminder-${today}`,
            });
          } catch {
            // Safari/iframe fallback handled by activeReminderBanner
          }
        }

        setData((prev) => ({
          ...prev,
          reminder: {
            ...prev.reminder,
            lastNotifiedDate: today,
          },
        }));
      }
    };

    checkReminder();
    const timer = window.setInterval(checkReminder, 30_000);
    return () => window.clearInterval(timer);
  }, [data.reminder, data.dailyLog]);

  const logActivity = useCallback(
    (delta: Partial<Omit<DailyActivity, 'date'>>) => {
      const today = getTodayKey();
      setData((prev) => {
        const existing = prev.dailyLog[today] ?? {
          date: today,
          xp: 0,
          minutes: 0,
          vocabReviewed: 0,
          questionsAnswered: 0,
          shadowingLines: 0,
        };
        return {
          ...prev,
          dailyLog: {
            ...prev.dailyLog,
            [today]: {
              date: today,
              xp: existing.xp + (delta.xp ?? 0),
              minutes: existing.minutes + (delta.minutes ?? 0),
              vocabReviewed: existing.vocabReviewed + (delta.vocabReviewed ?? 0),
              questionsAnswered: existing.questionsAnswered + (delta.questionsAnswered ?? 0),
              shadowingLines: existing.shadowingLines + (delta.shadowingLines ?? 0),
            },
          },
        };
      });
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setData((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setTheme = useCallback((theme: 'light' | 'dark') => {
    setData((prev) => ({ ...prev, theme }));
  }, []);

  const setPalette = useCallback((palette: ColorPalette) => {
    setData((prev) => ({ ...prev, palette }));
  }, []);

  const setUiStyle = useCallback((uiStyle: UiStyle) => {
    setData((prev) => ({ ...prev, uiStyle }));
  }, []);

  const updateVocabProgress = useCallback(
    (wordId: string, update: { status?: VocabStatus; isCorrect?: boolean; bookmarked?: boolean }) => {
      const today = getTodayKey();
      setData((prev) => {
        const current = prev.vocabProgress[wordId] ?? {
          status: 'new' as VocabStatus,
          correct: 0,
          incorrect: 0,
          lastReviewed: today,
          bookmarked: false,
          srsStreak: 0,
        };
        const nextCorrect = current.correct + (update.isCorrect === true ? 1 : 0);
        const nextIncorrect = current.incorrect + (update.isCorrect === false ? 1 : 0);
        let nextStatus = update.status ?? current.status;
        if (!update.status && update.isCorrect !== undefined) {
          if (update.isCorrect && nextCorrect >= 2) {
            nextStatus = 'mastered';
          } else {
            nextStatus = 'learning';
          }
        }

        // SM-2-lite spaced-repetition interval scheduling
        let nextStreak = current.srsStreak ?? 0;
        let nextReviewDate = current.nextReviewDate;
        if (update.isCorrect === false) {
          nextStreak = 0;
          nextReviewDate = today; // review again today
        } else if (update.isCorrect === true) {
          nextStreak += 1;
          const intervalDays =
            nextStreak === 1 ? 1 : nextStreak === 2 ? 3 : nextStreak === 3 ? 7 : nextStreak === 4 ? 14 : 30;
          nextReviewDate = addDaysToToday(intervalDays);
        } else if (update.status === 'mastered') {
          nextStreak = Math.max(nextStreak, 3);
          nextReviewDate = addDaysToToday(14);
        } else if (update.status === 'learning') {
          nextReviewDate = addDaysToToday(1);
        } else if (update.status === 'new') {
          nextStreak = 0;
          nextReviewDate = undefined;
        }

        const xpGain = update.isCorrect === true ? 5 : update.status === 'mastered' ? 5 : update.status ? 2 : 0;
        const todayEntry = prev.dailyLog[today] ?? {
          date: today,
          xp: 0,
          minutes: 0,
          vocabReviewed: 0,
          questionsAnswered: 0,
          shadowingLines: 0,
        };

        const shouldLogReview = update.status !== undefined || update.isCorrect !== undefined;

        return {
          ...prev,
          vocabProgress: {
            ...prev.vocabProgress,
            [wordId]: {
              status: nextStatus,
              correct: nextCorrect,
              incorrect: nextIncorrect,
              lastReviewed: today,
              bookmarked: update.bookmarked !== undefined ? update.bookmarked : current.bookmarked,
              srsStreak: nextStreak,
              nextReviewDate,
            },
          },
          dailyLog: shouldLogReview
            ? {
                ...prev.dailyLog,
                [today]: {
                  ...todayEntry,
                  xp: todayEntry.xp + xpGain,
                  minutes: todayEntry.minutes + 0.4,
                  vocabReviewed: todayEntry.vocabReviewed + 1,
                  questionsAnswered: todayEntry.questionsAnswered + (update.isCorrect !== undefined ? 1 : 0),
                },
              }
            : prev.dailyLog,
        };
      });
    },
    []
  );

  const addCustomVocab = useCallback((item: VocabItem) => {
    setData((prev) => ({
      ...prev,
      customDecks: prev.customDecks.includes(item.category)
        ? prev.customDecks
        : [...prev.customDecks, item.category],
      customVocab: [item, ...prev.customVocab],
    }));
  }, []);

  const importCustomVocabBulk = useCallback(
    (items: VocabItem[]): { added: number; skipped: number } => {
      const snapshot = dataRef.current;
      const existingSet = new Set(snapshot.customVocab.map((w) => w.word.trim().toLowerCase()));
      const uniqueNew: VocabItem[] = [];
      let skippedCount = 0;
      for (const item of items) {
        const key = item.word.trim().toLowerCase();
        if (!key || existingSet.has(key)) {
          skippedCount += 1;
          continue;
        }
        existingSet.add(key);
        uniqueNew.push(item);
      }
      if (uniqueNew.length > 0) {
        setData((prev) => {
          const prevSet = new Set(prev.customVocab.map((w) => w.word.trim().toLowerCase()));
          const filtered = uniqueNew.filter((item) => !prevSet.has(item.word.trim().toLowerCase()));
          if (filtered.length === 0) return prev;
          const newDecks = new Set(prev.customDecks);
          for (const item of filtered) {
            if (item.category) newDecks.add(item.category);
          }
          return {
            ...prev,
            customDecks: Array.from(newDecks),
            customVocab: [...filtered, ...prev.customVocab],
          };
        });
      }
      return { added: uniqueNew.length, skipped: skippedCount };
    },
    []
  );

  const addCustomDeck = useCallback((name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setData((prev) => {
      if (prev.customDecks.some((d) => d.toLowerCase() === clean.toLowerCase())) return prev;
      return {
        ...prev,
        customDecks: [...prev.customDecks, clean],
      };
    });
  }, []);

  const removeCustomDeck = useCallback((name: string) => {
    if (name === 'Personal Deck') return;
    setData((prev) => ({
      ...prev,
      customDecks: prev.customDecks.filter((d) => d !== name),
      customVocab: prev.customVocab.map((w) =>
        w.category === name ? { ...w, category: 'Personal Deck' } : w
      ),
    }));
  }, []);

  const removeCustomVocab = useCallback((wordId: string) => {
    setData((prev) => ({
      ...prev,
      customVocab: prev.customVocab.filter((w) => w.id !== wordId),
    }));
  }, []);

  const recordGrammarAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setData((prev) => {
      const exists = prev.missedGrammarIds.includes(questionId);
      if (isCorrect && !exists) return prev;
      if (!isCorrect && exists) return prev;
      const nextMissed = isCorrect
        ? prev.missedGrammarIds.filter((id) => id !== questionId)
        : [questionId, ...prev.missedGrammarIds];
      return {
        ...prev,
        missedGrammarIds: nextMissed,
        mistakeFixedCount: (prev.mistakeFixedCount ?? 0) + (isCorrect && exists ? 1 : 0),
      };
    });
  }, []);

  const recordListeningAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setData((prev) => {
      const exists = prev.missedListeningIds.includes(questionId);
      if (isCorrect && !exists) return prev;
      if (!isCorrect && exists) return prev;
      const nextMissed = isCorrect
        ? prev.missedListeningIds.filter((id) => id !== questionId)
        : [questionId, ...prev.missedListeningIds];
      return {
        ...prev,
        missedListeningIds: nextMissed,
        mistakeFixedCount: (prev.mistakeFixedCount ?? 0) + (isCorrect && exists ? 1 : 0),
      };
    });
  }, []);

  const useStreakFreeze = useCallback((): boolean => {
    const yesterday = getDateKeyOffset(1);
    const snapshot = dataRef.current;
    if (snapshot.streakFreezes <= 0) return false;
    if (snapshot.frozenDates.includes(yesterday)) return false;
    if ((snapshot.dailyLog[yesterday]?.xp ?? 0) > 0) return false;

    setData((prev) => {
      if (prev.streakFreezes <= 0) return prev;
      if (prev.frozenDates.includes(yesterday)) return prev;
      if ((prev.dailyLog[yesterday]?.xp ?? 0) > 0) return prev;
      return {
        ...prev,
        streakFreezes: Math.max(0, prev.streakFreezes - 1),
        frozenDates: [...prev.frozenDates, yesterday],
      };
    });
    return true;
  }, []);

  const claimWeeklyQuest = useCallback((questKey: string, bonusXp: number) => {
    const today = getTodayKey();
    setData((prev) => {
      if (prev.claimedQuestIds.includes(questKey)) return prev;
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      return {
        ...prev,
        claimedQuestIds: [...prev.claimedQuestIds, questKey],
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + bonusXp,
          },
        },
      };
    });
  }, []);

  const recordGrammarResult = useCallback((lessonId: string, scorePct: number, questionCount: number) => {
    const today = getTodayKey();
    setData((prev) => {
      const existing = prev.grammarProgress[lessonId];
      const bestScore = existing ? Math.max(existing.bestScore, scorePct) : scorePct;
      const completed = (existing?.completed ?? false) || scorePct >= 65;
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      const xpGain = Math.max(10, Math.round((scorePct / 100) * questionCount * 6));

      return {
        ...prev,
        grammarProgress: {
          ...prev.grammarProgress,
          [lessonId]: {
            completed,
            bestScore,
            attempts: (existing?.attempts ?? 0) + 1,
            lastAttempt: today,
          },
        },
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + xpGain,
            minutes: todayEntry.minutes + Math.max(2, questionCount * 0.5),
            questionsAnswered: todayEntry.questionsAnswered + questionCount,
          },
        },
      };
    });
  }, []);

  const toggleGrammarComplete = useCallback((lessonId: string) => {
    const today = getTodayKey();
    setData((prev) => {
      const existing = prev.grammarProgress[lessonId];
      const nextCompleted = !(existing?.completed ?? false);
      return {
        ...prev,
        grammarProgress: {
          ...prev.grammarProgress,
          [lessonId]: {
            completed: nextCompleted,
            bestScore: existing?.bestScore ?? 0,
            attempts: existing?.attempts ?? 0,
            lastAttempt: today,
          },
        },
      };
    });
  }, []);

  const recordShadowingPractice = useCallback((lessonId: string, linesPracticed: number, markComplete?: boolean) => {
    const today = getTodayKey();
    setData((prev) => {
      const completedShadowing =
        markComplete && !prev.completedShadowing.includes(lessonId)
          ? [...prev.completedShadowing, lessonId]
          : prev.completedShadowing;
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      return {
        ...prev,
        completedShadowing,
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + Math.max(4, linesPracticed * 3),
            minutes: todayEntry.minutes + Math.max(1, linesPracticed * 0.5),
            shadowingLines: todayEntry.shadowingLines + linesPracticed,
          },
        },
      };
    });
  }, []);

  const addCustomShadowing = useCallback((lesson: ShadowingLesson) => {
    setData((prev) => ({
      ...prev,
      customShadowing: [lesson, ...prev.customShadowing],
    }));
  }, []);

  const removeCustomShadowing = useCallback((lessonId: string) => {
    setData((prev) => ({
      ...prev,
      customShadowing: prev.customShadowing.filter((item) => item.id !== lessonId),
    }));
  }, []);

  const recordExerciseComplete = useCallback((exerciseId: string, xpGain = 12) => {
    const today = getTodayKey();
    setData((prev) => {
      const alreadyDone = prev.completedExercises.includes(exerciseId);
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      return {
        ...prev,
        completedExercises: alreadyDone
          ? prev.completedExercises
          : [...prev.completedExercises, exerciseId],
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + xpGain,
            minutes: todayEntry.minutes + 1.5,
            questionsAnswered: todayEntry.questionsAnswered + 1,
          },
        },
      };
    });
  }, []);

  const recordReadingComplete = useCallback((readingId: string, correctCount: number, totalQuestions: number) => {
    const today = getTodayKey();
    setData((prev) => {
      const alreadyDone = prev.completedReadings.includes(readingId);
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      const xpGain = Math.max(12, correctCount * 6);
      return {
        ...prev,
        completedReadings: alreadyDone
          ? prev.completedReadings
          : [...prev.completedReadings, readingId],
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + xpGain,
            minutes: todayEntry.minutes + 4,
            questionsAnswered: todayEntry.questionsAnswered + totalQuestions,
          },
        },
      };
    });
  }, []);

  const recordDialogueComplete = useCallback((dialogueId: string, optimalTurns: number, totalTurns: number) => {
    const today = getTodayKey();
    setData((prev) => {
      const alreadyDone = prev.completedDialogues.includes(dialogueId);
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      const xpGain = Math.max(14, optimalTurns * 6 + 4);
      return {
        ...prev,
        completedDialogues: alreadyDone
          ? prev.completedDialogues
          : [...prev.completedDialogues, dialogueId],
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + xpGain,
            minutes: todayEntry.minutes + 3.5,
            questionsAnswered: todayEntry.questionsAnswered + totalTurns,
            shadowingLines: todayEntry.shadowingLines + totalTurns,
          },
        },
      };
    });
  }, []);

  const recordListeningResult = useCallback(
    (videoId: string, correctCount: number, totalQuestions: number) => {
      const today = getTodayKey();
      const scorePct = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);
      setData((prev) => {
        const existing = prev.listeningProgress[videoId];
        const bestScore = Math.max(existing?.bestScore ?? 0, scorePct);
        const completed = (existing?.completed ?? false) || scorePct >= 50;
        const todayEntry = prev.dailyLog[today] ?? {
          date: today,
          xp: 0,
          minutes: 0,
          vocabReviewed: 0,
          questionsAnswered: 0,
          shadowingLines: 0,
        };
        const xpGain = Math.max(12, correctCount * 8);
        return {
          ...prev,
          listeningProgress: {
            ...prev.listeningProgress,
            [videoId]: {
              completed,
              bestScore,
              attempts: (existing?.attempts ?? 0) + 1,
              lastAttempt: today,
            },
          },
          dailyLog: {
            ...prev.dailyLog,
            [today]: {
              ...todayEntry,
              xp: todayEntry.xp + xpGain,
              minutes: todayEntry.minutes + 5,
              questionsAnswered: todayEntry.questionsAnswered + totalQuestions,
            },
          },
        };
      });
    },
    []
  );

  const savePlacementResult = useCallback((result: PlacementResult) => {
    const today = getTodayKey();
    setData((prev) => {
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      return {
        ...prev,
        placementResult: result,
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + 25,
            minutes: todayEntry.minutes + 5,
            questionsAnswered: todayEntry.questionsAnswered + result.total,
          },
        },
      };
    });
  }, []);

  const setActiveStudyPlan = useCallback((planId: string) => {
    setData((prev) => ({
      ...prev,
      activeStudyPlanId: planId,
    }));
  }, []);

  const togglePlanTask = useCallback((taskId: string, xpReward = 10) => {
    const today = getTodayKey();
    setData((prev) => {
      const exists = prev.completedPlanTaskIds.includes(taskId);
      const nextTasks = exists
        ? prev.completedPlanTaskIds.filter((id) => id !== taskId)
        : [...prev.completedPlanTaskIds, taskId];
      if (exists) {
        return {
          ...prev,
          completedPlanTaskIds: nextTasks,
        };
      }
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      return {
        ...prev,
        completedPlanTaskIds: nextTasks,
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + xpReward,
            minutes: todayEntry.minutes + 2,
          },
        },
      };
    });
  }, []);

  const recordExamAttempt = useCallback((attempt: ExamAttemptRecord) => {
    const today = getTodayKey();
    setData((prev) => {
      const todayEntry = prev.dailyLog[today] ?? {
        date: today,
        xp: 0,
        minutes: 0,
        vocabReviewed: 0,
        questionsAnswered: 0,
        shadowingLines: 0,
      };
      const earnedXp = Math.max(25, Math.round(attempt.overallPct * 0.6));
      const earnedMin = Math.max(3, Math.round(attempt.durationSec / 60));
      return {
        ...prev,
        examHistory: [attempt, ...prev.examHistory].slice(0, 20),
        dailyLog: {
          ...prev.dailyLog,
          [today]: {
            ...todayEntry,
            xp: todayEntry.xp + earnedXp,
            minutes: todayEntry.minutes + earnedMin,
            questionsAnswered: todayEntry.questionsAnswered + attempt.totalQuestions,
          },
        },
      };
    });
  }, []);

  const saveWritingDraft = useCallback(
    (promptId: string, text: string, markComplete = false) => {
      const today = getTodayKey();
      const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
      setData((prev) => {
        const existing = prev.writingDrafts[promptId];
        const nextCompleted = (existing?.completed ?? false) || markComplete;
        const todayEntry = prev.dailyLog[today] ?? {
          date: today,
          xp: 0,
          minutes: 0,
          vocabReviewed: 0,
          questionsAnswered: 0,
          shadowingLines: 0,
        };
        return {
          ...prev,
          writingDrafts: {
            ...prev.writingDrafts,
            [promptId]: {
              promptId,
              text,
              wordCount,
              updatedAt: today,
              completed: nextCompleted,
            },
          },
          dailyLog: markComplete
            ? {
                ...prev.dailyLog,
                [today]: {
                  ...todayEntry,
                  xp: todayEntry.xp + 20,
                  minutes: todayEntry.minutes + 6,
                },
              }
            : prev.dailyLog,
        };
      });
    },
    []
  );

  const saveGrammarNote = useCallback((lessonId: string, note: string) => {
    setData((prev) => {
      const trimmed = note;
      if (!trimmed.trim()) {
        const nextNotes = { ...prev.grammarNotes };
        delete nextNotes[lessonId];
        return { ...prev, grammarNotes: nextNotes };
      }
      return {
        ...prev,
        grammarNotes: {
          ...prev.grammarNotes,
          [lessonId]: trimmed,
        },
      };
    });
  }, []);

  const updateAudioPrefs = useCallback((partial: Partial<AudioPreferences>) => {
    setData((prev) => ({
      ...prev,
      audioPrefs: {
        ...prev.audioPrefs,
        ...partial,
      },
    }));
  }, []);

  const setUiLanguage = useCallback((uiLanguage: UiLanguagePreference) => {
    setData((prev) => ({
      ...prev,
      uiLanguage,
    }));
  }, []);

  const updateReminder = useCallback((partial: Partial<ReminderSettings>) => {
    setData((prev) => ({
      ...prev,
      reminder: {
        ...prev.reminder,
        ...partial,
      },
    }));
  }, []);

  const exportBackupJson = useCallback((): string => {
    return JSON.stringify(data, null, 2);
  }, [data]);

  const importBackupJson = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<UserStoreData>;
      if (!parsed || typeof parsed !== 'object' || typeof parsed.vocabProgress !== 'object') {
        return { ok: false, error: 'Invalid backup file format.' };
      }
      const defaults = createDefaultStore();
      setData({
        ...defaults,
        ...parsed,
        theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : defaults.theme,
        palette:
          parsed.palette && VALID_PALETTES.includes(parsed.palette)
            ? parsed.palette
            : defaults.palette,
        uiStyle:
          parsed.uiStyle && VALID_UI_STYLES.includes(parsed.uiStyle)
            ? parsed.uiStyle
            : defaults.uiStyle,
        uiLanguage: isUiLanguagePreference(parsed.uiLanguage)
          ? parsed.uiLanguage
          : defaults.uiLanguage,
        audioPrefs: {
          ...defaults.audioPrefs,
          ...(parsed.audioPrefs ?? {}),
          accent: parsed.audioPrefs?.accent === 'en-GB' ? 'en-GB' : 'en-US',
          engine: parsed.audioPrefs?.engine === 'neural' ? 'neural' : 'browser',
        },
        listeningProgress: parsed.listeningProgress ?? {},
        activeStudyPlanId:
          typeof parsed.activeStudyPlanId === 'string' && parsed.activeStudyPlanId
            ? parsed.activeStudyPlanId
            : defaults.activeStudyPlanId,
        completedPlanTaskIds: Array.isArray(parsed.completedPlanTaskIds)
          ? parsed.completedPlanTaskIds
          : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        reminder: {
          ...defaults.reminder,
          ...(parsed.reminder ?? {}),
        },
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file.' };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = createDefaultStore();
    const current = dataRef.current;
    fresh.theme = current.theme;
    fresh.palette = current.palette;
    fresh.uiStyle = current.uiStyle;
    fresh.uiLanguage = current.uiLanguage;
    setData(fresh);
  }, []);

  // Derived analytics
  const stats = useMemo(() => {
    const today = getTodayKey();
    const todayActivity = data.dailyLog[today] ?? {
      date: today,
      xp: 0,
      minutes: 0,
      vocabReviewed: 0,
      questionsAnswered: 0,
      shadowingLines: 0,
    };

    // Calculate current consecutive streak (honoring Streak Freeze protected days)
    const frozenSet = new Set(data.frozenDates);
    let streak = 0;
    const todayHasActivity = (data.dailyLog[today]?.xp ?? 0) > 0;
    const startOffset = todayHasActivity ? 0 : 1;
    for (let i = startOffset; i < 365; i++) {
      const key = getDateKeyOffset(i);
      if ((data.dailyLog[key]?.xp ?? 0) > 0 || frozenSet.has(key)) {
        streak++;
      } else {
        break;
      }
    }

    // Check if user missed yesterday but had activity 2 days ago (eligible for Streak Freeze rescue)
    const yesterdayKey = getDateKeyOffset(1);
    const twoDaysAgoKey = getDateKeyOffset(2);
    const yesterdayMissed =
      (data.dailyLog[yesterdayKey]?.xp ?? 0) === 0 && !frozenSet.has(yesterdayKey);
    const twoDaysAgoActive =
      (data.dailyLog[twoDaysAgoKey]?.xp ?? 0) > 0 || frozenSet.has(twoDaysAgoKey);
    const canFreezeYesterday = yesterdayMissed && twoDaysAgoActive && data.streakFreezes > 0;

    // Last 7 days series for chart
    const last7Days = Array.from({ length: 7 }, (_, idx) => {
      const daysAgo = 6 - idx;
      const key = getDateKeyOffset(daysAgo);
      const d = new Date();
      d.setDate(d.getDate() - daysAgo);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      const entry = data.dailyLog[key];
      return {
        date: key,
        label,
        dayOfWeek: d.getDay(),
        isToday: daysAgo === 0,
        xp: entry?.xp ?? 0,
        minutes: Math.round(entry?.minutes ?? 0),
        vocabReviewed: entry?.vocabReviewed ?? 0,
        questionsAnswered: entry?.questionsAnswered ?? 0,
      };
    });

    // Last 28 days series for consistency heatmap
    const last28Days = Array.from({ length: 28 }, (_, idx) => {
      const daysAgo = 27 - idx;
      const key = getDateKeyOffset(daysAgo);
      const entry = data.dailyLog[key];
      const xp = entry?.xp ?? 0;
      const level =
        xp === 0 ? 0 : xp < data.reminder.dailyGoalXp * 0.5 ? 1 : xp < data.reminder.dailyGoalXp ? 2 : 3;
      return {
        date: key,
        isToday: daysAgo === 0,
        xp,
        minutes: Math.round(entry?.minutes ?? 0),
        level,
      };
    });

    const totalXp = Object.values(data.dailyLog).reduce((s, d) => s + d.xp, 0);
    const totalMinutes = Math.round(Object.values(data.dailyLog).reduce((s, d) => s + d.minutes, 0));
    const totalQuestions = Object.values(data.dailyLog).reduce((s, d) => s + d.questionsAnswered, 0);

    const vocabEntries = Object.entries(data.vocabProgress);
    const masteredVocab = vocabEntries.filter(([, v]) => v.status === 'mastered').length;
    const learningVocab = vocabEntries.filter(([, v]) => v.status === 'learning').length;
    const bookmarkedVocab = vocabEntries.filter(([, v]) => v.bookmarked).length;
    const dueVocabIds = vocabEntries
      .filter(([, v]) => Boolean(v.nextReviewDate && v.nextReviewDate <= today))
      .map(([id]) => id);

    const totalVocabCorrect = vocabEntries.reduce((s, [, v]) => s + v.correct, 0);
    const totalVocabAttempts = vocabEntries.reduce((s, [, v]) => s + v.correct + v.incorrect, 0);

    const grammarEntries = Object.values(data.grammarProgress);
    const completedGrammar = grammarEntries.filter((g) => g.completed).length;
    const avgGrammarScore =
      grammarEntries.filter((g) => g.attempts > 0).length > 0
        ? Math.round(
            grammarEntries.filter((g) => g.attempts > 0).reduce((s, g) => s + g.bestScore, 0) /
              grammarEntries.filter((g) => g.attempts > 0).length
          )
        : 0;

    const dailyGoalPct = Math.min(100, Math.round((todayActivity.xp / Math.max(10, data.reminder.dailyGoalXp)) * 100));

    const completedReadingsCount = data.completedReadings.length;
    const completedDialoguesCount = data.completedDialogues.length;
    const completedListeningCount = Object.values(data.listeningProgress).filter(
      (l) => l.completed
    ).length;
    const completedWritingCount = Object.values(data.writingDrafts).filter((d) => d.completed).length;

    const milestones = [
      {
        id: 'ms-placement',
        title: 'CEFR Diagnostic',
        detail: data.placementResult ? `Assessed at ${data.placementResult.cefr}` : 'Complete the 18-item placement check',
        achieved: Boolean(data.placementResult),
      },
      {
        id: 'ms-vocab-25',
        title: 'Lexicon Builder',
        detail: `${Math.min(masteredVocab, 25)} / 25 mastered words`,
        achieved: masteredVocab >= 25,
      },
      {
        id: 'ms-grammar-5',
        title: 'Syntax Foundation',
        detail: `${Math.min(completedGrammar, 5)} / 5 grammar units passed`,
        achieved: completedGrammar >= 5,
      },
      {
        id: 'ms-shadow-3',
        title: 'Vocal & Dialogue Fluency',
        detail: `${Math.min(data.completedShadowing.length + completedDialoguesCount, 4)} / 4 talks or dialogues logged`,
        achieved: data.completedShadowing.length + completedDialoguesCount >= 4,
      },
      {
        id: 'ms-reading-writing',
        title: 'Reader & Writer',
        detail: `${Math.min(completedReadingsCount + completedWritingCount, 4)} / 4 articles & essays finished`,
        achieved: completedReadingsCount + completedWritingCount >= 4,
      },
      {
        id: 'ms-streak-7',
        title: '7-Day Cadence',
        detail: `${Math.min(streak, 7)} / 7 consecutive study days`,
        achieved: streak >= 7,
      },
    ];

    const weakVocabIds = vocabEntries
      .filter(([, v]) => v.incorrect > 0 && v.status !== 'mastered')
      .map(([id]) => id);

    // Rolling 7-day weekly quest metrics
    const currentWeekKey = getCurrentWeekKey();
    const weeklyXp = last7Days.reduce((s, d) => s + d.xp, 0);
    const weeklyVocab = last7Days.reduce((s, d) => s + d.vocabReviewed, 0);
    const weeklyQuestions = last7Days.reduce((s, d) => s + d.questionsAnswered, 0);
    const weeklyMinutes = last7Days.reduce((s, d) => s + d.minutes, 0);

    const weeklyQuests = [
      {
        id: `${currentWeekKey}:vocab`,
        type: 'vocab' as const,
        current: weeklyVocab,
        target: 30,
        bonusXp: 35,
        claimed: data.claimedQuestIds.includes(`${currentWeekKey}:vocab`),
      },
      {
        id: `${currentWeekKey}:questions`,
        type: 'questions' as const,
        current: weeklyQuestions,
        target: 25,
        bonusXp: 35,
        claimed: data.claimedQuestIds.includes(`${currentWeekKey}:questions`),
      },
      {
        id: `${currentWeekKey}:xp`,
        type: 'xp' as const,
        current: weeklyXp,
        target: 250,
        bonusXp: 50,
        claimed: data.claimedQuestIds.includes(`${currentWeekKey}:xp`),
      },
      {
        id: `${currentWeekKey}:minutes`,
        type: 'minutes' as const,
        current: weeklyMinutes,
        target: 30,
        bonusXp: 40,
        claimed: data.claimedQuestIds.includes(`${currentWeekKey}:minutes`),
      },
    ];

    const badges = [
      {
        id: 'badge-first-xp',
        icon: 'spark' as const,
        achieved: totalXp >= 50,
        progress: Math.min(totalXp, 50),
        target: 50,
      },
      {
        id: 'badge-streak-7',
        icon: 'flame' as const,
        achieved: streak >= 7,
        progress: Math.min(streak, 7),
        target: 7,
      },
      {
        id: 'badge-vocab-50',
        icon: 'book' as const,
        achieved: masteredVocab >= 50,
        progress: Math.min(masteredVocab, 50),
        target: 50,
      },
      {
        id: 'badge-grammar-5',
        icon: 'layers' as const,
        achieved: completedGrammar >= 5,
        progress: Math.min(completedGrammar, 5),
        target: 5,
      },
      {
        id: 'badge-listening-5',
        icon: 'headphones' as const,
        achieved: completedListeningCount >= 5,
        progress: Math.min(completedListeningCount, 5),
        target: 5,
      },
      {
        id: 'badge-reading-3',
        icon: 'feather' as const,
        achieved: completedReadingsCount >= 3,
        progress: Math.min(completedReadingsCount, 3),
        target: 3,
      },
      {
        id: 'badge-shadow-3',
        icon: 'mic' as const,
        achieved: data.completedShadowing.length >= 3,
        progress: Math.min(data.completedShadowing.length, 3),
        target: 3,
      },
      {
        id: 'badge-fixer-10',
        icon: 'shield' as const,
        achieved: (data.mistakeFixedCount ?? 0) >= 10,
        progress: Math.min(data.mistakeFixedCount ?? 0, 10),
        target: 10,
      },
    ];

    const totalWeakSpots =
      data.missedGrammarIds.length + data.missedListeningIds.length + weakVocabIds.length;

    const nextFreezeXpRemaining = 300 - (totalXp % 300);

    return {
      streak,
      canFreezeYesterday,
      nextFreezeXpRemaining,
      todayActivity,
      dailyGoalPct,
      last7Days,
      last28Days,
      totalXp,
      totalMinutes,
      totalQuestions,
      masteredVocab,
      learningVocab,
      bookmarkedVocab,
      dueVocabIds,
      dueVocabCount: dueVocabIds.length,
      weakVocabIds,
      weakVocabCount: weakVocabIds.length,
      vocabAccuracy: totalVocabAttempts > 0 ? Math.round((totalVocabCorrect / totalVocabAttempts) * 100) : 0,
      completedGrammar,
      avgGrammarScore,
      missedGrammarCount: data.missedGrammarIds.length,
      missedListeningCount: data.missedListeningIds.length,
      totalWeakSpots,
      completedShadowingCount: data.completedShadowing.length,
      completedExercisesCount: data.completedExercises.length,
      completedReadingsCount,
      completedDialoguesCount,
      completedListeningCount,
      completedWritingCount,
      milestones,
      weeklyQuests,
      badges,
    };
  }, [data]);

  // Auto-grant +1 Streak Freeze (up to max 3) every 300 total XP earned
  useEffect(() => {
    const earnedTier = Math.floor(stats.totalXp / 300);
    const prevTier = data.streakFreezeEarnedTier ?? 0;
    if (earnedTier > prevTier) {
      const gained = earnedTier - prevTier;
      setData((prev) => ({
        ...prev,
        streakFreezeEarnedTier: earnedTier,
        streakFreezes: Math.min(3, prev.streakFreezes + gained),
      }));
    }
  }, [stats.totalXp, data.streakFreezeEarnedTier]);

  const dismissReminderBanner = useCallback(() => {
    setActiveReminderBanner(null);
  }, []);

  return useMemo(
    () => ({
      data,
      stats,
      activeReminderBanner,
      dismissReminderBanner,
      toggleTheme,
      setTheme,
      setPalette,
      setUiStyle,
      setUiLanguage,
      updateAudioPrefs,
      logActivity,
      updateVocabProgress,
      addCustomVocab,
      importCustomVocabBulk,
      addCustomDeck,
      removeCustomDeck,
      removeCustomVocab,
      recordGrammarAnswer,
      recordListeningAnswer,
      recordGrammarResult,
      toggleGrammarComplete,
      saveGrammarNote,
      recordShadowingPractice,
      addCustomShadowing,
      removeCustomShadowing,
      recordExerciseComplete,
      recordReadingComplete,
      recordDialogueComplete,
      recordListeningResult,
      saveWritingDraft,
      savePlacementResult,
      setActiveStudyPlan,
      togglePlanTask,
      recordExamAttempt,
      useStreakFreeze,
      claimWeeklyQuest,
      updateReminder,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    }),
    [
      data,
      stats,
      activeReminderBanner,
      dismissReminderBanner,
      toggleTheme,
      setTheme,
      setPalette,
      setUiStyle,
      setUiLanguage,
      updateAudioPrefs,
      logActivity,
      updateVocabProgress,
      addCustomVocab,
      importCustomVocabBulk,
      addCustomDeck,
      removeCustomDeck,
      removeCustomVocab,
      recordGrammarAnswer,
      recordListeningAnswer,
      recordGrammarResult,
      toggleGrammarComplete,
      saveGrammarNote,
      recordShadowingPractice,
      addCustomShadowing,
      removeCustomShadowing,
      recordExerciseComplete,
      recordReadingComplete,
      recordDialogueComplete,
      recordListeningResult,
      saveWritingDraft,
      savePlacementResult,
      setActiveStudyPlan,
      togglePlanTask,
      recordExamAttempt,
      useStreakFreeze,
      claimWeeklyQuest,
      updateReminder,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    ]
  );
}

export type AppStore = ReturnType<typeof useAppStore>;
