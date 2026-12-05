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
import { BONUS_BEGINNER_QUESTIONS } from './grammarQuestionsBonusBeginner';
import { BONUS_INTERMEDIATE_QUESTIONS } from './grammarQuestionsBonusIntermediate';
import { BONUS_ADVANCED_QUESTIONS } from './grammarQuestionsBonusAdvanced';
import { PLUS_BEGINNER_QUESTIONS } from './grammarQuestionsPlusBeginner';
import { PLUS_INTERMEDIATE_QUESTIONS } from './grammarQuestionsPlusIntermediate';
import { PLUS_ADVANCED_QUESTIONS } from './grammarQuestionsPlusAdvanced';
import { MASTER_BEGINNER_QUESTIONS } from './grammarQuestionsMasterBeginner';
import { MASTER_INTERMEDIATE_QUESTIONS } from './grammarQuestionsMasterIntermediate';
import { MASTER_ADVANCED_QUESTIONS } from './grammarQuestionsMasterAdvanced';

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

const RAW_LESSONS: GrammarLesson[] = [
  ...BEGINNER_GRAMMAR,
  ...EXTRA_BEGINNER_GRAMMAR,
  ...SUPREME_BEGINNER_GRAMMAR,
  ...ULTRA_BEGINNER_GRAMMAR,
  ...APEX_BEGINNER_GRAMMAR,
  ...INTERMEDIATE_GRAMMAR,
  ...EXTRA_INTERMEDIATE_GRAMMAR,
  ...SUPREME_INTERMEDIATE_GRAMMAR,
  ...ULTRA_INTERMEDIATE_GRAMMAR,
  ...APEX_INTERMEDIATE_GRAMMAR,
  ...ADVANCED_GRAMMAR,
  ...EXTRA_ADVANCED_GRAMMAR,
  ...SUPREME_ADVANCED_GRAMMAR,
  ...ULTRA_ADVANCED_GRAMMAR,
  ...APEX_ADVANCED_GRAMMAR,
];

export const ALL_GRAMMAR_LESSONS: GrammarLesson[] = RAW_LESSONS.map((lesson, idx) => {
  const bonus = BONUS_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const plus = PLUS_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  const master = MASTER_QUESTIONS_BY_LESSON[lesson.id] ?? [];
  return {
    ...lesson,
    order: idx + 1,
    questions: [...lesson.questions, ...bonus, ...plus, ...master],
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
