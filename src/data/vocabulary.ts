import type { Level, VocabItem } from '../types';
import { BEGINNER_VOCAB } from './vocabBeginner';
import { INTERMEDIATE_VOCAB } from './vocabIntermediate';
import { ADVANCED_VOCAB } from './vocabAdvanced';
import { CORE_PLUS_VOCAB } from './vocabCorePlus';
import { VOCAB_EXPANSION } from './vocabExpansion';
import { VOCAB_PLUS } from './vocabPlus';
import { VOCAB_MASTER } from './vocabMaster';
import { VOCAB_SUPREME } from './vocabSupreme';
import { VOCAB_ULTRA } from './vocabUltra';
import { VOCAB_APEX } from './vocabApex';

// Combine and deduplicate by normalized word while preserving level ordering
function buildUniqueVocab(): VocabItem[] {
  const seen = new Set<string>();
  const all = [
    ...BEGINNER_VOCAB,
    ...INTERMEDIATE_VOCAB,
    ...ADVANCED_VOCAB,
    ...CORE_PLUS_VOCAB,
    ...VOCAB_EXPANSION,
    ...VOCAB_PLUS,
    ...VOCAB_MASTER,
    ...VOCAB_SUPREME,
    ...VOCAB_ULTRA,
    ...VOCAB_APEX,
  ];
  const unique: VocabItem[] = [];

  for (const item of all) {
    const key = item.word.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}

export const ALL_VOCABULARY: VocabItem[] = buildUniqueVocab();

export const VOCAB_COUNTS: Record<Level | 'all', number> = {
  all: ALL_VOCABULARY.length,
  beginner: ALL_VOCABULARY.filter((v) => v.level === 'beginner').length,
  intermediate: ALL_VOCABULARY.filter((v) => v.level === 'intermediate').length,
  advanced: ALL_VOCABULARY.filter((v) => v.level === 'advanced').length,
};

export const VOCAB_CATEGORIES: string[] = Array.from(
  new Set(ALL_VOCABULARY.map((v) => v.category))
).sort();

export type VocabQuizMode = 'definition' | 'cloze' | 'listening';

export interface GeneratedVocabQuestion {
  id: string;
  wordItem: VocabItem;
  mode: VocabQuizMode;
  prompt: string;
  subPrompt?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskWordInExample(example: string, word: string): string {
  const pattern = new RegExp(`\\b${escapeRegExp(word)}\\w*\\b`, 'i');
  if (pattern.test(example)) {
    return example.replace(pattern, '________');
  }
  // Fallback: mask first word of phrase or show definition context
  const firstToken = word.split(' ')[0];
  const fallbackPattern = new RegExp(`\\b${escapeRegExp(firstToken)}\\w*\\b`, 'i');
  if (fallbackPattern.test(example)) {
    return example.replace(fallbackPattern, '________');
  }
  return `${example} (Target: ________)`;
}

export function generateVocabQuiz(options: {
  level: Level | 'all';
  mode: VocabQuizMode | 'mixed';
  count: number;
  category?: string;
  prioritizeIds?: string[];
  extraItems?: VocabItem[];
}): GeneratedVocabQuestion[] {
  const combinedSource =
    options.extraItems && options.extraItems.length > 0
      ? [...options.extraItems, ...ALL_VOCABULARY]
      : ALL_VOCABULARY;

  let pool = combinedSource.filter((item) => {
    if (options.level !== 'all' && item.level !== options.level) return false;
    if (options.category && options.category !== 'All' && item.category !== options.category) return false;
    return true;
  });

  if (pool.length < 4) {
    pool = combinedSource;
  }

  let selected: VocabItem[];
  if (options.prioritizeIds && options.prioritizeIds.length > 0) {
    const prioritySet = new Set(options.prioritizeIds);
    const priorityItems = shuffleArray(pool.filter((w) => prioritySet.has(w.id)));
    const otherItems = shuffleArray(pool.filter((w) => !prioritySet.has(w.id)));
    selected = [...priorityItems, ...otherItems].slice(0, Math.min(options.count, pool.length));
  } else {
    selected = shuffleArray(pool).slice(0, Math.min(options.count, pool.length));
  }

  const modes: VocabQuizMode[] = ['definition', 'cloze', 'listening'];

  return selected.map((item, idx) => {
    const qMode: VocabQuizMode =
      options.mode === 'mixed' ? modes[idx % modes.length] : options.mode;

    // Pick 3 distractors from same level & preferably same part of speech for fair challenge
    const sameLevelPos = pool.filter(
      (candidate) => candidate.id !== item.id && candidate.pos === item.pos
    );
    const distractorSource = sameLevelPos.length >= 3 ? sameLevelPos : pool.filter((c) => c.id !== item.id);
    const distractors = shuffleArray(distractorSource).slice(0, 3);

    if (qMode === 'definition') {
      const choiceItems = shuffleArray([item, ...distractors]);
      const correctIndex = choiceItems.findIndex((c) => c.id === item.id);
      return {
        id: `vq-${item.id}-${idx}`,
        wordItem: item,
        mode: 'definition',
        prompt: `Which word matches this definition?`,
        subPrompt: item.definition,
        options: choiceItems.map((c) => c.word),
        correctIndex,
        explanation: `"${item.word}" (${item.pos}) means: ${item.definition} Example: "${item.example}"`,
      };
    }

    if (qMode === 'cloze') {
      const masked = maskWordInExample(item.example, item.word);
      const choiceItems = shuffleArray([item, ...distractors]);
      const correctIndex = choiceItems.findIndex((c) => c.id === item.id);
      return {
        id: `vq-${item.id}-${idx}`,
        wordItem: item,
        mode: 'cloze',
        prompt: masked,
        subPrompt: `Clue: ${item.definition}`,
        options: choiceItems.map((c) => c.word),
        correctIndex,
        explanation: `"${item.word}" fits naturally here: "${item.example}"`,
      };
    }

    // Listening mode: audio plays word + example, choose definition
    const choiceItems = shuffleArray([item, ...distractors]);
    const correctIndex = choiceItems.findIndex((c) => c.id === item.id);
    return {
      id: `vq-${item.id}-${idx}`,
      wordItem: item,
      mode: 'listening',
      prompt: 'Listen to the spoken word and select its meaning.',
      subPrompt: item.ipa,
      options: choiceItems.map((c) => c.definition),
      correctIndex,
      explanation: `You heard "${item.word}" ${item.ipa} (${item.pos}): ${item.definition}`,
    };
  });
}
