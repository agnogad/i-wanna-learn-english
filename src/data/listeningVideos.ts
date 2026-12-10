import type { ListeningVideoLesson } from '../types';
import { BEGINNER_LISTENING_VIDEOS } from './listeningBeginner';
import { INTERMEDIATE_LISTENING_VIDEOS } from './listeningIntermediate';
import { ADVANCED_LISTENING_VIDEOS } from './listeningAdvanced';
import { SUPREME_LISTENING_VIDEOS } from './listeningSupreme';
import { ULTRA_LISTENING_VIDEOS } from './listeningUltra';
import { APEX_LISTENING_VIDEOS } from './listeningApex';
import { ATLAS_BEGINNER_LISTENING } from './listeningAtlasBeginner';
import { ATLAS_INTERMEDIATE_LISTENING } from './listeningAtlasIntermediate';
import { ATLAS_ADVANCED_LISTENING } from './listeningAtlasAdvanced';
import { MERIDIAN_BEGINNER_LISTENING_A } from './listeningMeridianBeginnerA';
import { MERIDIAN_BEGINNER_LISTENING_B } from './listeningMeridianBeginnerB';
import { MERIDIAN_INTERMEDIATE_LISTENING_A } from './listeningMeridianIntermediateA';
import { MERIDIAN_INTERMEDIATE_LISTENING_B } from './listeningMeridianIntermediateB';
import { MERIDIAN_ADVANCED_LISTENING_A } from './listeningMeridianAdvancedA';
import { MERIDIAN_ADVANCED_LISTENING_B } from './listeningMeridianAdvancedB';

export const LISTENING_VIDEOS: ListeningVideoLesson[] = [
  ...BEGINNER_LISTENING_VIDEOS,
  ...INTERMEDIATE_LISTENING_VIDEOS,
  ...ADVANCED_LISTENING_VIDEOS,
  ...SUPREME_LISTENING_VIDEOS,
  ...ULTRA_LISTENING_VIDEOS,
  ...APEX_LISTENING_VIDEOS,
  ...ATLAS_BEGINNER_LISTENING,
  ...ATLAS_INTERMEDIATE_LISTENING,
  ...ATLAS_ADVANCED_LISTENING,
  ...MERIDIAN_BEGINNER_LISTENING_A,
  ...MERIDIAN_BEGINNER_LISTENING_B,
  ...MERIDIAN_INTERMEDIATE_LISTENING_A,
  ...MERIDIAN_INTERMEDIATE_LISTENING_B,
  ...MERIDIAN_ADVANCED_LISTENING_A,
  ...MERIDIAN_ADVANCED_LISTENING_B,
];

export const TOTAL_LISTENING_QUESTIONS = LISTENING_VIDEOS.reduce(
  (sum, video) => sum + video.questions.length,
  0
);
