export type Level = 'beginner' | 'intermediate' | 'advanced';

export type NavTab = 'dashboard' | 'vocabulary' | 'grammar' | 'shadowing' | 'exercises';

export interface VocabItem {
  id: string;
  word: string;
  pos: 'noun' | 'verb' | 'adj' | 'adv' | 'phrase';
  ipa: string;
  definition: string;
  example: string;
  level: Level;
  category: string;
}

export type VocabStatus = 'new' | 'learning' | 'mastered';

export interface VocabProgress {
  status: VocabStatus;
  correct: number;
  incorrect: number;
  lastReviewed: string;
  bookmarked?: boolean;
  /** YYYY-MM-DD when word is next due for spaced-repetition review */
  nextReviewDate?: string;
  /** Consecutive correct recalls for interval scheduling */
  srsStreak?: number;
}

export interface GrammarRule {
  title: string;
  explanation: string;
  examples: string[];
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  note: string;
}

export interface GrammarQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  type?: 'mcq' | 'cloze' | 'error';
}

export interface GrammarLesson {
  id: string;
  order: number;
  title: string;
  cefr: string;
  level: Level;
  category: string;
  summary: string;
  formula: string;
  rules: GrammarRule[];
  mistakes: GrammarMistake[];
  questions: GrammarQuestion[];
}

export interface ShadowingLine {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  focus?: string;
}

export interface ShadowingLesson {
  id: string;
  title: string;
  speaker: string;
  level: Level;
  cefr: string;
  topic: string;
  durationLabel: string;
  youtubeId: string;
  description: string;
  keyPhrases: { phrase: string; meaning: string }[];
  transcript: ShadowingLine[];
  isCustom?: boolean;
}

export interface SentenceBuilderExercise {
  id: string;
  level: Level;
  topic: string;
  hint: string;
  tokens: string[];
  correctSentence: string;
  explanation: string;
}

export interface ErrorSpotExercise {
  id: string;
  level: Level;
  topic: string;
  segments: string[];
  errorIndex: number;
  correction: string;
  explanation: string;
}

export interface ClozePassageExercise {
  id: string;
  level: Level;
  title: string;
  topic: string;
  /** Text parts around blanks; blanks.length === parts.length - 1 */
  parts: string[];
  blanks: {
    options: string[];
    answer: string;
    explanation: string;
  }[];
}

export interface DictationExercise {
  id: string;
  level: Level;
  topic: string;
  sentence: string;
  focusNote: string;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  xp: number;
  minutes: number;
  vocabReviewed: number;
  questionsAnswered: number;
  shadowingLines: number;
}

export interface ReminderSettings {
  enabled: boolean;
  time: string; // HH:MM (24h)
  days: number[]; // 0=Sun..6=Sat
  dailyGoalXp: number;
  lastNotifiedDate?: string;
}

export interface GrammarProgress {
  completed: boolean;
  bestScore: number; // percentage 0..100
  attempts: number;
  lastAttempt: string;
}

export type TtsEngine = 'browser' | 'neural';

export interface AudioPreferences {
  accent: 'en-US' | 'en-GB';
  rate: number;
  engine?: TtsEngine;
  neuralVoiceId?: string;
  browserVoiceName?: string;
}

export interface PlacementResult {
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  recommendedLevel: Level;
  score: number;
  total: number;
  breakdown: {
    beginner: { correct: number; total: number };
    intermediate: { correct: number; total: number };
    advanced: { correct: number; total: number };
  };
  takenAt: string; // YYYY-MM-DD
}

export interface ReadingGlossaryTerm {
  term: string;
  ipa: string;
  pos: 'noun' | 'verb' | 'adj' | 'adv' | 'phrase';
  definition: string;
  example: string;
}

export interface ReadingQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  level: Level;
  cefr: string;
  topic: string;
  readTimeMin: number;
  paragraphs: string[];
  glossary: ReadingGlossaryTerm[];
  questions: ReadingQuestion[];
}

export interface WritingPrompt {
  id: string;
  level: Level;
  cefr: string;
  genre: string;
  title: string;
  scenario: string;
  minWords: number;
  maxWords: number;
  usefulExpressions: string[];
  targetVocabulary: string[];
  modelResponse: string;
}

export interface WritingDraft {
  promptId: string;
  text: string;
  wordCount: number;
  updatedAt: string; // YYYY-MM-DD
  completed: boolean;
}

export interface MinimalPairEntry {
  id: string;
  contrast: string;
  category: 'Vowels' | 'Consonants' | 'Word Stress';
  wordA: string;
  ipaA: string;
  wordB: string;
  ipaB: string;
  tip: string;
  sentence: string;
}

export interface PronunciationTrapEntry {
  word: string;
  ipa: string;
  trap: string;
  tip: string;
  example: string;
}

export interface DialogueOption {
  text: string;
  quality: 'optimal' | 'acceptable' | 'awkward';
  feedback: string;
  partnerReply: string;
}

export interface DialogueTurn {
  id: string;
  partnerLine: string;
  contextCue: string;
  options: DialogueOption[];
}

export interface DialogueScenario {
  id: string;
  title: string;
  level: Level;
  cefr: string;
  setting: string;
  partnerRole: string;
  goal: string;
  keyExpressions: { expression: string; meaning: string }[];
  turns: DialogueTurn[];
}

export interface ListeningVocabItem {
  term: string;
  meaning: string;
  example: string;
}

export interface ListeningQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  timestampSec?: number;
}

export interface ListeningVideoLesson {
  id: string;
  title: string;
  channel: string;
  level: Level;
  cefr: string;
  topic: string;
  accent: 'American (US)' | 'British (UK)' | 'International';
  durationLabel: string;
  youtubeId: string;
  summary: string;
  listeningTip: string;
  keyVocab: ListeningVocabItem[];
  questions: ListeningQuestion[];
}

export interface ListeningProgress {
  completed: boolean;
  bestScore: number; // percentage 0..100
  attempts: number;
  lastAttempt: string; // YYYY-MM-DD
}

export type ColorPalette = 'meadow' | 'ocean' | 'sakura' | 'sunset' | 'cosmic' | 'monochrome';

export type UiStyle = 'default' | 'sharply' | 'materialyou' | 'apple' | 'editorial';

export type UiLanguage = 'en' | 'tr' | 'ru';
export type UiLanguagePreference = 'auto' | UiLanguage;

export type ExamPreset = 'ielts' | 'toefl' | 'yds' | 'general';

export interface ExamAttemptRecord {
  id: string;
  date: string; // YYYY-MM-DD
  preset: ExamPreset;
  level: Level | 'mixed';
  totalQuestions: number;
  correctCount: number;
  overallPct: number;
  durationSec: number;
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  ieltsBand: number;
  toeflScore: number;
  ydsScore: number;
  sectionScores: {
    vocab: number;
    grammar: number;
    reading: number;
    listening: number;
  };
}

export interface UserStoreData {
  version: number;
  theme: 'light' | 'dark';
  palette: ColorPalette;
  uiStyle?: UiStyle;
  uiLanguage?: UiLanguagePreference;
  audioPrefs: AudioPreferences;
  vocabProgress: Record<string, VocabProgress>;
  customVocab: VocabItem[];
  grammarProgress: Record<string, GrammarProgress>;
  grammarNotes: Record<string, string>;
  missedGrammarIds: string[];
  missedListeningIds: string[];
  mistakeFixedCount?: number;
  customDecks: string[];
  streakFreezes: number;
  streakFreezeEarnedTier?: number;
  frozenDates: string[];
  claimedQuestIds: string[];
  completedShadowing: string[];
  customShadowing: ShadowingLesson[];
  completedExercises: string[];
  completedReadings: string[];
  completedDialogues: string[];
  listeningProgress: Record<string, ListeningProgress>;
  writingDrafts: Record<string, WritingDraft>;
  placementResult?: PlacementResult;
  activeStudyPlanId: string;
  completedPlanTaskIds: string[];
  examHistory: ExamAttemptRecord[];
  dailyLog: Record<string, DailyActivity>;
  reminder: ReminderSettings;
}

export interface IrregularVerbEntry {
  base: string;
  past: string;
  participle: string;
  pattern: 'AAA' | 'ABB' | 'ABC' | 'ABA';
  meaning: string;
  example: string;
}

export interface PhrasalVerbEntry {
  verb: string;
  level: Level;
  separable: boolean;
  meaning: string;
  example: string;
}

export interface IdiomEntry {
  expression: string;
  level: Level;
  register: 'Everyday' | 'Workplace' | 'Academic';
  meaning: string;
  example: string;
}

export interface WordFamilyEntry {
  id: string;
  root: string;
  level: Level;
  cefr: string;
  noun: string;
  verb: string;
  adjective: string;
  adverb: string;
  example: string;
  quizSentence: string;
  answer: string;
  targetPos: 'Noun' | 'Verb' | 'Adjective' | 'Adverb';
  explanation: string;
}

export interface ConfusablePairEntry {
  id: string;
  level: Level;
  cefr: string;
  wordA: string;
  wordB: string;
  diffSummary: string;
  exampleA: string;
  exampleB: string;
  quizSentence: string;
  answer: 'A' | 'B';
  explanation: string;
}

