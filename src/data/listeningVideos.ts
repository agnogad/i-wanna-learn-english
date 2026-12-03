import type { ListeningVideoLesson } from '../types';
import { BEGINNER_LISTENING_VIDEOS } from './listeningBeginner';
import { INTERMEDIATE_LISTENING_VIDEOS } from './listeningIntermediate';
import { ADVANCED_LISTENING_VIDEOS } from './listeningAdvanced';
import { SUPREME_LISTENING_VIDEOS } from './listeningSupreme';

export const LISTENING_VIDEOS: ListeningVideoLesson[] = [
  ...BEGINNER_LISTENING_VIDEOS,
  ...INTERMEDIATE_LISTENING_VIDEOS,
  ...ADVANCED_LISTENING_VIDEOS,
  ...SUPREME_LISTENING_VIDEOS,
];

export const TOTAL_LISTENING_QUESTIONS = LISTENING_VIDEOS.reduce(
  (sum, video) => sum + video.questions.length,
  0
);
