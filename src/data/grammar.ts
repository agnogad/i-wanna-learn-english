import type { GrammarLesson, GrammarQuestion, Level } from '../types';
import { BEGINNER_GRAMMAR } from './grammarBeginner';
import { INTERMEDIATE_GRAMMAR } from './grammarIntermediate';
import { ADVANCED_GRAMMAR } from './grammarAdvanced';
import { EXTRA_BEGINNER_GRAMMAR } from './grammarExtraBeginner';
import { EXTRA_INTERMEDIATE_GRAMMAR } from './grammarExtraIntermediate';
import { EXTRA_ADVANCED_GRAMMAR } from './grammarExtraAdvanced';
import {
  SUPREME_ADVANCED_GRAMMAR,
  SUPREME_BEGINNER_GRAMMAR,
  SUPREME_INTERMEDIATE_GRAMMAR,
} from './grammarSupreme';
import {
  ULTRA_ADVANCED_GRAMMAR,
  ULTRA_BEGINNER_GRAMMAR,
  ULTRA_INTERMEDIATE_GRAMMAR,
} from './grammarUltra';
import {
  APEX_ADVANCED_GRAMMAR,
  APEX_BEGINNER_GRAMMAR,
  APEX_INTERMEDIATE_GRAMMAR,
} from './grammarApex';
import {
  HORIZON_ADVANCED_GRAMMAR,
  HORIZON_BEGINNER_GRAMMAR,
  HORIZON_INTERMEDIATE_GRAMMAR,
} from './grammarHorizon';
import { BONUS_BEGINNER_QUESTIONS } from './grammarQuestionsBonusBeginner';
import { BONUS_INTERMEDIATE_QUESTIONS } from './grammarQuestionsBonusIntermediate';
import { BONUS_ADVANCED_QUESTIONS } from './grammarQuestionsBonusAdvanced';
import { PLUS_BEGINNER_QUESTIONS } from './grammarQuestionsPlusBeginner';
import { PLUS_INTERMEDIATE_QUESTIONS } from './grammarQuestionsPlusIntermediate';
import { PLUS_ADVANCED_QUESTIONS } from './grammarQuestionsPlusAdvanced';
import { MASTER_BEGINNER_QUESTIONS } from './grammarQuestionsMasterBeginner';
import { MASTER_INTERMEDIATE_QUESTIONS } from './grammarQuestionsMasterIntermediate';
import { MASTER_ADVANCED_QUESTIONS } from './grammarQuestionsMasterAdvanced';
import { ATLAS_BEGINNER_GRAMMAR } from './grammarAtlasBeginner';
import { ATLAS_INTERMEDIATE_GRAMMAR } from './grammarAtlasIntermediate';
import { ATLAS_ADVANCED_GRAMMAR } from './grammarAtlasAdvanced';
import { ATLAS_BEGINNER_QUESTIONS } from './grammarQuestionsAtlasBeginner';
import { ATLAS_INTERMEDIATE_QUESTIONS } from './grammarQuestionsAtlasIntermediate';
import { ATLAS_ADVANCED_QUESTIONS } from './grammarQuestionsAtlasAdvanced';
import { GRAMMAR_MERIDIAN_BEGINNER_A } from './grammarMeridianBeginnerA';
import { GRAMMAR_MERIDIAN_BEGINNER_B } from './grammarMeridianBeginnerB';
import { GRAMMAR_MERIDIAN_INTERMEDIATE_A } from './grammarMeridianIntermediateA';
import { GRAMMAR_MERIDIAN_INTERMEDIATE_B } from './grammarMeridianIntermediateB';
import { GRAMMAR_MERIDIAN_ADVANCED_A } from './grammarMeridianAdvancedA';
import { GRAMMAR_MERIDIAN_ADVANCED_B } from './grammarMeridianAdvancedB';
import { MERIDIAN_BEGINNER_QUESTIONS } from './grammarQuestionsMeridianBeginner';
import { MERIDIAN_INTERMEDIATE_QUESTIONS } from './grammarQuestionsMeridianIntermediate';
import { MERIDIAN_ADVANCED_QUESTIONS } from './grammarQuestionsMeridianAdvanced';
import { GRAMMAR_SOLSTICE_BEGINNER_A } from './grammarSolsticeBeginnerA';
import { GRAMMAR_SOLSTICE_BEGINNER_B } from './grammarSolsticeBeginnerB';
import { GRAMMAR_SOLSTICE_BEGINNER_C } from './grammarSolsticeBeginnerC';
import { GRAMMAR_SOLSTICE_BEGINNER_D } from './grammarSolsticeBeginnerD';
import { GRAMMAR_SOLSTICE_BEGINNER_E } from './grammarSolsticeBeginnerE';
import { GRAMMAR_SOLSTICE_BEGINNER_F } from './grammarSolsticeBeginnerF';
import { GRAMMAR_SOLSTICE_INTERMEDIATE_A } from './grammarSolsticeIntermediateA';
import { GRAMMAR_SOLSTICE_INTERMEDIATE_B } from './grammarSolsticeIntermediateB';
import { GRAMMAR_SOLSTICE_INTERMEDIATE_C } from './grammarSolsticeIntermediateC';
import { GRAMMAR_SOLSTICE_INTERMEDIATE_D } from './grammarSolsticeIntermediateD';
import { GRAMMAR_SOLSTICE_INTERMEDIATE_E } from './grammarSolsticeIntermediateE';
import { GRAMMAR_SOLSTICE_INTERMEDIATE_F } from './grammarSolsticeIntermediateF';
import { GRAMMAR_SOLSTICE_ADVANCED_A } from './grammarSolsticeAdvancedA';
import { GRAMMAR_SOLSTICE_ADVANCED_B } from './grammarSolsticeAdvancedB';
import { GRAMMAR_SOLSTICE_ADVANCED_C } from './grammarSolsticeAdvancedC';
import { GRAMMAR_SOLSTICE_ADVANCED_D } from './grammarSolsticeAdvancedD';
import { GRAMMAR_SOLSTICE_ADVANCED_E } from './grammarSolsticeAdvancedE';
import { GRAMMAR_SOLSTICE_ADVANCED_F } from './grammarSolsticeAdvancedF';
import { GRAMMAR_QUESTIONS_SOLSTICE_BEGINNER_A } from './grammarQuestionsSolsticeBeginnerA';
import { GRAMMAR_QUESTIONS_SOLSTICE_BEGINNER_B } from './grammarQuestionsSolsticeBeginnerB';
import { GRAMMAR_QUESTIONS_SOLSTICE_BEGINNER_C } from './grammarQuestionsSolsticeBeginnerC';
import { GRAMMAR_QUESTIONS_SOLSTICE_INTERMEDIATE_A } from './grammarQuestionsSolsticeIntermediateA';
import { GRAMMAR_QUESTIONS_SOLSTICE_INTERMEDIATE_B } from './grammarQuestionsSolsticeIntermediateB';
import { GRAMMAR_QUESTIONS_SOLSTICE_INTERMEDIATE_C } from './grammarQuestionsSolsticeIntermediateC';
import { GRAMMAR_QUESTIONS_SOLSTICE_ADVANCED_A } from './grammarQuestionsSolsticeAdvancedA';
import { GRAMMAR_QUESTIONS_SOLSTICE_ADVANCED_B } from './grammarQuestionsSolsticeAdvancedB';
import { GRAMMAR_QUESTIONS_SOLSTICE_ADVANCED_C } from './grammarQuestionsSolsticeAdvancedC';

const BONUS_QUESTIONS_BY_LESSON: Record<string, GrammarQuestion[]> = {
  ...BONUS_BEGINNER_QUESTIONS,
  ...BONUS_INTERMEDIATE_QUESTIONS,
  ...BONUS_ADVANCED_QUESTIONS,
};

const PLUS_QUESTIONS_BY_LESSON: Record<string, GrammarQuestion[]> = {
  ...PLUS_BEGINNER_QUESTIONS,
  ...PLUS_INTERMEDIATE_QUESTIONS,
  ...PLUS_ADVANCED_QUESTIONS,
};

const MASTER_QUESTIONS_BY_LESSON: Record<string, GrammarQuestion[]> = {
  ...MASTER_BEGINNER_QUESTIONS,
  ...MASTER_INTERMEDIATE_QUESTIONS,
  ...MASTER_ADVANCED_QUESTIONS,
};

const ATLAS_QUESTIONS_BY_LESSON: Record<string, GrammarQuestion[]> = {
  ...ATLAS_BEGINNER_QUESTIONS,
  ...ATLAS_INTERMEDIATE_QUESTIONS,
  ...ATLAS_ADVANCED_QUESTIONS,
};

const MERIDIAN_QUESTIONS_BY_LESSON: Record<string, GrammarQuestion[]> = {
  ...MERIDIAN_BEGINNER_QUESTIONS,
  ...MERIDIAN_INTERMEDIATE_QUESTIONS,
  ...MERIDIAN_ADVANCED_QUESTIONS,
};

const SOLSTICE_QUESTIONS_BY_LESSON: Record<string, GrammarQuestion[]> = {
  ...GRAMMAR_QUESTIONS_SOLSTICE_BEGINNER_A,
  ...GRAMMAR_QUESTIONS_SOLSTICE_BEGINNER_B,
  ...GRAMMAR_QUESTIONS_SOLSTICE_BEGINNER_C,
  ...GRAMMAR_QUESTIONS_SOLSTICE_INTERMEDIATE_A,
  ...GRAMMAR_QUESTIONS_SOLSTICE_INTERMEDIATE_B,
  ...GRAMMAR_QUESTIONS_SOLSTICE_INTERMEDIATE_C,
  ...GRAMMAR_QUESTIONS_SOLSTICE_ADVANCED_A,
  ...GRAMMAR_QUESTIONS_SOLSTICE_ADVANCED_B,
  ...GRAMMAR_QUESTIONS_SOLSTICE_ADVANCED_C,
};

const RAW_LESSONS: GrammarLesson[] = [
  ...BEGINNER_GRAMMAR,
  ...EXTRA_BEGINNER_GRAMMAR,
  ...SUPREME_BEGINNER_GRAMMAR,
  ...ULTRA_BEGINNER_GRAMMAR,
  ...APEX_BEGINNER_GRAMMAR,
  ...HORIZON_BEGINNER_GRAMMAR,
  ...ATLAS_BEGINNER_GRAMMAR,
  ...GRAMMAR_MERIDIAN_BEGINNER_A,
  ...GRAMMAR_MERIDIAN_BEGINNER_B,
  ...GRAMMAR_SOLSTICE_BEGINNER_A,
  ...GRAMMAR_SOLSTICE_BEGINNER_B,
  ...GRAMMAR_SOLSTICE_BEGINNER_C,
  ...GRAMMAR_SOLSTICE_BEGINNER_D,
  ...GRAMMAR_SOLSTICE_BEGINNER_E,
  ...GRAMMAR_SOLSTICE_BEGINNER_F,
  ...INTERMEDIATE_GRAMMAR,
  ...EXTRA_INTERMEDIATE_GRAMMAR,
  ...SUPREME_INTERMEDIATE_GRAMMAR,
  ...ULTRA_INTERMEDIATE_GRAMMAR,
  ...APEX_INTERMEDIATE_GRAMMAR,
  ...HORIZON_INTERMEDIATE_GRAMMAR,
  ...ATLAS_INTERMEDIATE_GRAMMAR,
  ...GRAMMAR_MERIDIAN_INTERMEDIATE_A,
  ...GRAMMAR_MERIDIAN_INTERMEDIATE_B,
  ...GRAMMAR_SOLSTICE_INTERMEDIATE_A,
  ...GRAMMAR_SOLSTICE_INTERMEDIATE_B,
  ...GRAMMAR_SOLSTICE_INTERMEDIATE_C,
  ...GRAMMAR_SOLSTICE_INTERMEDIATE_D,
  ...GRAMMAR_SOLSTICE_INTERMEDIATE_E,
  ...GRAMMAR_SOLSTICE_INTERMEDIATE_F,
  ...ADVANCED_GRAMMAR,
  ...EXTRA_ADVANCED_GRAMMAR,
  ...SUPREME_ADVANCED_GRAMMAR,
  ...ULTRA_ADVANCED_GRAMMAR,
  ...APEX_ADVANCED_GRAMMAR,
  ...HORIZON_ADVANCED_GRAMMAR,
  ...ATLAS_ADVANCED_GRAMMAR,
  ...GRAMMAR_MERIDIAN_ADVANCED_A,
  ...GRAMMAR_MERIDIAN_ADVANCED_B,
  ...GRAMMAR_SOLSTICE_ADVANCED_A,
  ...GRAMMAR_SOLSTICE_ADVANCED_B,
  ...GRAMMAR_SOLSTICE_ADVANCED_C,
  ...GRAMMAR_SOLSTICE_ADVANCED_D,
  ...GRAMMAR_SOLSTICE_ADVANCED_E,
  ...GRAMMAR_SOLSTICE_ADVANCED_F,
];

export const ALL_GRAMMAR_LESSONS: GrammarLesson[] = RAW_LESSONS.map((lesson, idx) => {
  const bonus = BONUS_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const plus = PLUS_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const master = MASTER_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const atlas = ATLAS_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const meridian = MERIDIAN_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const solstice = SOLSTICE_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  return {
    ...lesson,
    order: idx + 1,
    questions: [...lesson.questions, ...bonus, ...plus, ...master, ...atlas, ...meridian, ...solstice],
  };
});

export const GRAMMAR_COUNTS: Record<Level | 'all', number> = {
  all: ALL_GRAMMAR_LESSONS.length,
  beginner: ALL_GRAMMAR_LESSONS.filter((l) => l.level === 'beginner').length,
  intermediate: ALL_GRAMMAR_LESSONS.filter((l) => l.level === 'intermediate').length,
  advanced: ALL_GRAMMAR_LESSONS.filter((l) => l.level === 'advanced').length,
};

export const TOTAL_GRAMMAR_QUESTIONS = ALL_GRAMMAR_LESSONS.reduce(
  (sum, lesson) => sum + lesson.questions.length,
  0,
);

export function getMixedGrammarExam(
  level: Level | 'all',
  count = 15,
): (GrammarQuestion & { lessonTitle: string; cefr: string })[] {
  const lessons =
    level === 'all'
      ? ALL_GRAMMAR_LESSONS
      : ALL_GRAMMAR_LESSONS.filter((l) => l.level === level);

  const pool = lessons.flatMap((lesson) =>
    lesson.questions.map((q) => ({
      ...q,
      lessonTitle: lesson.title,
      cefr: lesson.cefr,
    })),
  );

  // Fisher-Yates shuffle
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(count, arr.length));
}

export function getGrammarQuestionsByIds(
  ids: string[],
): (GrammarQuestion & { lessonTitle: string; cefr: string })[] {
  const wanted = new Set(ids);
  if (wanted.size === 0) return [];
  const found: (GrammarQuestion & { lessonTitle: string; cefr: string })[] = [];
  for (const lesson of ALL_GRAMMAR_LESSONS) {
    for (const q of lesson.questions) {
      if (wanted.has(q.id)) {
        found.push({
          ...q,
          lessonTitle: lesson.title,
          cefr: lesson.cefr,
        });
      }
    }
  }
  return found;
}
