export type OptionKey = 'a' | 'b' | 'c' | 'd';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Topic {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  accent: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  numberInTopic: number;
  prompt: string;
  options: QuestionOption[];
  /**
   * Standard single-choice: length 1.
   * Multi-select ('multi'): user must select ALL keys in correctAnswers.
   * Either-accepted ('either'): user may pick ANY single key in correctAnswers (e.g. synonyms like Felsic/Acidic).
   */
  answerMode: 'single' | 'multi' | 'either';
  correctAnswers: OptionKey[];
  explanation: string;
  distractorNote: string;
  keyTerms: string[];
  diagramType?: 'fossil-range-12-7';
}

export type CardStatus = 'new' | 'learning' | 'review' | 'mastered';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface CardProgress {
  questionId: string;
  status: CardStatus;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: number; // epoch ms
  lastReviewedAt: number | null;
  lapses: number;
  correctCount: number;
  attemptCount: number;
}

export interface LearnerProfile {
  id: string;
  name: string;
  createdAt: number;
  dailyStreak: number;
  lastStudyDate: string | null; // YYYY-MM-DD
  totalAnswered: number;
  cards: Record<string, CardProgress>;
}

export interface AppStorage {
  version: number;
  activeProfileId: string;
  profiles: Record<string, LearnerProfile>;
}
