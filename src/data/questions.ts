import { QuizQuestion } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const QUESTIONS: QuizQuestion[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

export const QUESTIONS_BY_ID: Record<string, QuizQuestion> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);
