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
import { VOCAB_HORIZON } from './vocabHorizon';
import { VOCAB_ATLAS_BEGINNER_A } from './vocabAtlasBeginnerA';
import { VOCAB_ATLAS_BEGINNER_B } from './vocabAtlasBeginnerB';
import { VOCAB_ATLAS_INTERMEDIATE_A } from './vocabAtlasIntermediateA';
import { VOCAB_ATLAS_INTERMEDIATE_B } from './vocabAtlasIntermediateB';
import { VOCAB_ATLAS_ADVANCED_A } from './vocabAtlasAdvancedA';
import { VOCAB_ATLAS_ADVANCED_B } from './vocabAtlasAdvancedB';
import { VOCAB_ATLAS_TOPUP } from './vocabAtlasTopUp';
import { VOCAB_MERIDIAN_BEGINNER_A } from './vocabMeridianBeginnerA';
import { VOCAB_MERIDIAN_BEGINNER_B } from './vocabMeridianBeginnerB';
import { VOCAB_MERIDIAN_BEGINNER_C } from './vocabMeridianBeginnerC';
import { VOCAB_MERIDIAN_BEGINNER_D } from './vocabMeridianBeginnerD';
import { VOCAB_MERIDIAN_BEGINNER_E } from './vocabMeridianBeginnerE';
import { VOCAB_MERIDIAN_INTERMEDIATE_A } from './vocabMeridianIntermediateA';
import { VOCAB_MERIDIAN_INTERMEDIATE_B } from './vocabMeridianIntermediateB';
import { VOCAB_MERIDIAN_INTERMEDIATE_C } from './vocabMeridianIntermediateC';
import { VOCAB_MERIDIAN_INTERMEDIATE_D } from './vocabMeridianIntermediateD';
import { VOCAB_MERIDIAN_INTERMEDIATE_E } from './vocabMeridianIntermediateE';
import { VOCAB_MERIDIAN_ADVANCED_A } from './vocabMeridianAdvancedA';
import { VOCAB_MERIDIAN_ADVANCED_B } from './vocabMeridianAdvancedB';
import { VOCAB_MERIDIAN_ADVANCED_C } from './vocabMeridianAdvancedC';
import { VOCAB_MERIDIAN_ADVANCED_D } from './vocabMeridianAdvancedD';
import { VOCAB_MERIDIAN_TOPUP_BEGINNER } from './vocabMeridianTopUpBeginner';
import { VOCAB_MERIDIAN_TOPUP_INTERMEDIATE_A } from './vocabMeridianTopUpIntermediateA';
import { VOCAB_MERIDIAN_TOPUP_INTERMEDIATE_B } from './vocabMeridianTopUpIntermediateB';
import { VOCAB_MERIDIAN_TOPUP_ADVANCED } from './vocabMeridianTopUpAdvanced';
import { VOCAB_MERIDIAN_TOPUP_FINAL_A } from './vocabMeridianTopUpFinalA';
import { VOCAB_MERIDIAN_TOPUP_FINAL_B } from './vocabMeridianTopUpFinalB';
import { VOCAB_MERIDIAN_TOPUP_FINAL_C } from './vocabMeridianTopUpFinalC';
import { VOCAB_SOLSTICE_BEGINNER_A } from './vocabSolsticeBeginnerA';
import { VOCAB_SOLSTICE_BEGINNER_B } from './vocabSolsticeBeginnerB';
import { VOCAB_SOLSTICE_BEGINNER_C } from './vocabSolsticeBeginnerC';
import { VOCAB_SOLSTICE_BEGINNER_D } from './vocabSolsticeBeginnerD';
import { VOCAB_SOLSTICE_BEGINNER_E } from './vocabSolsticeBeginnerE';
import { VOCAB_SOLSTICE_BEGINNER_F } from './vocabSolsticeBeginnerF';
import { VOCAB_SOLSTICE_BEGINNER_G } from './vocabSolsticeBeginnerG';
import { VOCAB_SOLSTICE_BEGINNER_H } from './vocabSolsticeBeginnerH';
import { VOCAB_SOLSTICE_BEGINNER_I } from './vocabSolsticeBeginnerI';
import { VOCAB_SOLSTICE_BEGINNER_J } from './vocabSolsticeBeginnerJ';
import { VOCAB_SOLSTICE_BEGINNER_K } from './vocabSolsticeBeginnerK';
import { VOCAB_SOLSTICE_BEGINNER_L } from './vocabSolsticeBeginnerL';
import { VOCAB_SOLSTICE_BEGINNER_M } from './vocabSolsticeBeginnerM';
import { VOCAB_SOLSTICE_BEGINNER_N } from './vocabSolsticeBeginnerN';
import { VOCAB_SOLSTICE_BEGINNER_O } from './vocabSolsticeBeginnerO';
import { VOCAB_SOLSTICE_BEGINNER_P } from './vocabSolsticeBeginnerP';
import { VOCAB_SOLSTICE_BEGINNER_Q } from './vocabSolsticeBeginnerQ';
import { VOCAB_SOLSTICE_BEGINNER_R } from './vocabSolsticeBeginnerR';
import { VOCAB_SOLSTICE_INTERMEDIATE_A } from './vocabSolsticeIntermediateA';
import { VOCAB_SOLSTICE_INTERMEDIATE_B } from './vocabSolsticeIntermediateB';
import { VOCAB_SOLSTICE_INTERMEDIATE_C } from './vocabSolsticeIntermediateC';
import { VOCAB_SOLSTICE_INTERMEDIATE_D } from './vocabSolsticeIntermediateD';
import { VOCAB_SOLSTICE_INTERMEDIATE_E } from './vocabSolsticeIntermediateE';
import { VOCAB_SOLSTICE_INTERMEDIATE_F } from './vocabSolsticeIntermediateF';
import { VOCAB_SOLSTICE_INTERMEDIATE_G } from './vocabSolsticeIntermediateG';
import { VOCAB_SOLSTICE_INTERMEDIATE_H } from './vocabSolsticeIntermediateH';
import { VOCAB_SOLSTICE_INTERMEDIATE_I } from './vocabSolsticeIntermediateI';
import { VOCAB_SOLSTICE_INTERMEDIATE_J } from './vocabSolsticeIntermediateJ';
import { VOCAB_SOLSTICE_INTERMEDIATE_K } from './vocabSolsticeIntermediateK';
import { VOCAB_SOLSTICE_INTERMEDIATE_L } from './vocabSolsticeIntermediateL';
import { VOCAB_SOLSTICE_INTERMEDIATE_M } from './vocabSolsticeIntermediateM';
import { VOCAB_SOLSTICE_INTERMEDIATE_N } from './vocabSolsticeIntermediateN';
import { VOCAB_SOLSTICE_INTERMEDIATE_O } from './vocabSolsticeIntermediateO';
import { VOCAB_SOLSTICE_INTERMEDIATE_P } from './vocabSolsticeIntermediateP';
import { VOCAB_SOLSTICE_ADVANCED_A } from './vocabSolsticeAdvancedA';
import { VOCAB_SOLSTICE_ADVANCED_B } from './vocabSolsticeAdvancedB';
import { VOCAB_SOLSTICE_ADVANCED_C } from './vocabSolsticeAdvancedC';
import { VOCAB_SOLSTICE_ADVANCED_D } from './vocabSolsticeAdvancedD';
import { VOCAB_SOLSTICE_ADVANCED_E } from './vocabSolsticeAdvancedE';
import { VOCAB_SOLSTICE_ADVANCED_F } from './vocabSolsticeAdvancedF';
import { VOCAB_SOLSTICE_ADVANCED_G } from './vocabSolsticeAdvancedG';
import { VOCAB_SOLSTICE_ADVANCED_H } from './vocabSolsticeAdvancedH';
import { VOCAB_SOLSTICE_ADVANCED_I } from './vocabSolsticeAdvancedI';
import { VOCAB_SOLSTICE_ADVANCED_J } from './vocabSolsticeAdvancedJ';
import { VOCAB_SOLSTICE_ADVANCED_K } from './vocabSolsticeAdvancedK';
import { VOCAB_SOLSTICE_ADVANCED_L } from './vocabSolsticeAdvancedL';
import { VOCAB_SOLSTICE_ADVANCED_M } from './vocabSolsticeAdvancedM';
import { VOCAB_SOLSTICE_ADVANCED_N } from './vocabSolsticeAdvancedN';
import { VOCAB_SOLSTICE_ADVANCED_O } from './vocabSolsticeAdvancedO';
import { VOCAB_SOLSTICE_ADVANCED_P } from './vocabSolsticeAdvancedP';
import { VOCAB_SOLSTICE_ADVANCED_Q } from './vocabSolsticeAdvancedQ';
import { VOCAB_SOLSTICE_ADVANCED_R } from './vocabSolsticeAdvancedR';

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
    ...VOCAB_HORIZON,
    ...VOCAB_ATLAS_BEGINNER_A,
    ...VOCAB_ATLAS_BEGINNER_B,
    ...VOCAB_ATLAS_INTERMEDIATE_A,
    ...VOCAB_ATLAS_INTERMEDIATE_B,
    ...VOCAB_ATLAS_ADVANCED_A,
    ...VOCAB_ATLAS_ADVANCED_B,
    ...VOCAB_ATLAS_TOPUP,
    ...VOCAB_MERIDIAN_BEGINNER_A,
    ...VOCAB_MERIDIAN_BEGINNER_B,
    ...VOCAB_MERIDIAN_BEGINNER_C,
    ...VOCAB_MERIDIAN_BEGINNER_D,
    ...VOCAB_MERIDIAN_BEGINNER_E,
    ...VOCAB_MERIDIAN_INTERMEDIATE_A,
    ...VOCAB_MERIDIAN_INTERMEDIATE_B,
    ...VOCAB_MERIDIAN_INTERMEDIATE_C,
    ...VOCAB_MERIDIAN_INTERMEDIATE_D,
    ...VOCAB_MERIDIAN_INTERMEDIATE_E,
    ...VOCAB_MERIDIAN_ADVANCED_A,
    ...VOCAB_MERIDIAN_ADVANCED_B,
    ...VOCAB_MERIDIAN_ADVANCED_C,
    ...VOCAB_MERIDIAN_ADVANCED_D,
    ...VOCAB_MERIDIAN_TOPUP_BEGINNER,
    ...VOCAB_MERIDIAN_TOPUP_INTERMEDIATE_A,
    ...VOCAB_MERIDIAN_TOPUP_INTERMEDIATE_B,
    ...VOCAB_MERIDIAN_TOPUP_ADVANCED,
    ...VOCAB_MERIDIAN_TOPUP_FINAL_A,
    ...VOCAB_MERIDIAN_TOPUP_FINAL_B,
    ...VOCAB_MERIDIAN_TOPUP_FINAL_C,
    ...VOCAB_SOLSTICE_BEGINNER_A,
    ...VOCAB_SOLSTICE_BEGINNER_B,
    ...VOCAB_SOLSTICE_BEGINNER_C,
    ...VOCAB_SOLSTICE_BEGINNER_D,
    ...VOCAB_SOLSTICE_BEGINNER_E,
    ...VOCAB_SOLSTICE_BEGINNER_F,
    ...VOCAB_SOLSTICE_BEGINNER_G,
    ...VOCAB_SOLSTICE_BEGINNER_H,
    ...VOCAB_SOLSTICE_BEGINNER_I,
    ...VOCAB_SOLSTICE_BEGINNER_J,
    ...VOCAB_SOLSTICE_BEGINNER_K,
    ...VOCAB_SOLSTICE_BEGINNER_L,
    ...VOCAB_SOLSTICE_BEGINNER_M,
    ...VOCAB_SOLSTICE_BEGINNER_N,
    ...VOCAB_SOLSTICE_BEGINNER_O,
    ...VOCAB_SOLSTICE_BEGINNER_P,
    ...VOCAB_SOLSTICE_BEGINNER_Q,
    ...VOCAB_SOLSTICE_BEGINNER_R,
    ...VOCAB_SOLSTICE_INTERMEDIATE_A,
    ...VOCAB_SOLSTICE_INTERMEDIATE_B,
    ...VOCAB_SOLSTICE_INTERMEDIATE_C,
    ...VOCAB_SOLSTICE_INTERMEDIATE_D,
    ...VOCAB_SOLSTICE_INTERMEDIATE_E,
    ...VOCAB_SOLSTICE_INTERMEDIATE_F,
    ...VOCAB_SOLSTICE_INTERMEDIATE_G,
    ...VOCAB_SOLSTICE_INTERMEDIATE_H,
    ...VOCAB_SOLSTICE_INTERMEDIATE_I,
    ...VOCAB_SOLSTICE_INTERMEDIATE_J,
    ...VOCAB_SOLSTICE_INTERMEDIATE_K,
    ...VOCAB_SOLSTICE_INTERMEDIATE_L,
    ...VOCAB_SOLSTICE_INTERMEDIATE_M,
    ...VOCAB_SOLSTICE_INTERMEDIATE_N,
    ...VOCAB_SOLSTICE_INTERMEDIATE_O,
    ...VOCAB_SOLSTICE_INTERMEDIATE_P,
    ...VOCAB_SOLSTICE_ADVANCED_A,
    ...VOCAB_SOLSTICE_ADVANCED_B,
    ...VOCAB_SOLSTICE_ADVANCED_C,
    ...VOCAB_SOLSTICE_ADVANCED_D,
    ...VOCAB_SOLSTICE_ADVANCED_E,
    ...VOCAB_SOLSTICE_ADVANCED_F,
    ...VOCAB_SOLSTICE_ADVANCED_G,
    ...VOCAB_SOLSTICE_ADVANCED_H,
    ...VOCAB_SOLSTICE_ADVANCED_I,
    ...VOCAB_SOLSTICE_ADVANCED_J,
    ...VOCAB_SOLSTICE_ADVANCED_K,
    ...VOCAB_SOLSTICE_ADVANCED_L,
    ...VOCAB_SOLSTICE_ADVANCED_M,
    ...VOCAB_SOLSTICE_ADVANCED_N,
    ...VOCAB_SOLSTICE_ADVANCED_O,
    ...VOCAB_SOLSTICE_ADVANCED_P,
    ...VOCAB_SOLSTICE_ADVANCED_Q,
    ...VOCAB_SOLSTICE_ADVANCED_R,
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
