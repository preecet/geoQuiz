import { CardProgress, CardStatus, QuizQuestion, ReviewRating } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;
const TEN_MIN_MS = 10 * 60 * 1000;

export function createInitialCardProgress(questionId: string): CardProgress {
  return {
    questionId,
    status: 'new',
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReviewAt: 0,
    lastReviewedAt: null,
    lapses: 0,
    correctCount: 0,
    attemptCount: 0,
  };
}

export function isCardDue(card: CardProgress | undefined, now: number = Date.now()): boolean {
  if (!card || card.status === 'new') return false;
  return card.nextReviewAt <= now;
}

export function computeNextIntervalDays(
  card: CardProgress,
  rating: ReviewRating
): { intervalDays: number; easeFactor: number; repetitions: number; status: CardStatus } {
  let ease = card.easeFactor;
  let reps = card.repetitions;
  let interval = card.intervalDays;

  if (rating === 'again') {
    return {
      intervalDays: 0,
      easeFactor: Math.max(1.3, Number((ease - 0.2).toFixed(2))),
      repetitions: 0,
      status: 'learning',
    };
  }

  if (rating === 'hard') {
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
    if (reps === 0) {
      interval = 0.5; // 12 hours
    } else if (reps === 1) {
      interval = 2;
    } else {
      interval = Math.max(1, Math.round(interval * 1.2));
    }
    reps += 1;
  } else if (rating === 'good') {
    if (reps === 0) {
      interval = 1;
    } else if (reps === 1) {
      interval = 6;
    } else {
      interval = Math.max(2, Math.round(interval * ease));
    }
    reps += 1;
  } else {
    // easy
    ease = Math.min(3.0, Number((ease + 0.15).toFixed(2)));
    if (reps === 0) {
      interval = 4;
    } else if (reps === 1) {
      interval = 10;
    } else {
      interval = Math.max(4, Math.round(interval * ease * 1.3));
    }
    reps += 1;
  }

  const status: CardStatus =
    interval >= 14 && reps >= 3 ? 'mastered' : interval >= 1 ? 'review' : 'learning';

  return { intervalDays: interval, easeFactor: ease, repetitions: reps, status };
}

export function scheduleCardReview(
  existing: CardProgress | undefined,
  questionId: string,
  rating: ReviewRating,
  wasCorrect: boolean,
  now: number = Date.now()
): CardProgress {
  const base = existing ?? createInitialCardProgress(questionId);
  const next = computeNextIntervalDays(base, rating);

  return {
    questionId,
    status: next.status,
    repetitions: next.repetitions,
    intervalDays: next.intervalDays,
    easeFactor: next.easeFactor,
    nextReviewAt:
      next.intervalDays === 0 ? now + TEN_MIN_MS : now + Math.round(next.intervalDays * DAY_MS),
    lastReviewedAt: now,
    lapses: rating === 'again' ? base.lapses + 1 : base.lapses,
    correctCount: base.correctCount + (wasCorrect ? 1 : 0),
    attemptCount: base.attemptCount + 1,
  };
}

export function formatInterval(days: number): string {
  if (days <= 0) return 'This session';
  if (days < 1) return `${Math.round(days * 24)} hrs`;
  if (days === 1) return '1 day';
  if (days < 30) return `${Math.round(days)} days`;
  const months = days / 30;
  if (months < 12) return `${months.toFixed(1).replace(/\.0$/, '')} mo`;
  return `${(days / 365).toFixed(1).replace(/\.0$/, '')} yr`;
}

export function formatRelativeDue(nextReviewAt: number, now: number = Date.now()): string {
  if (nextReviewAt <= now) return 'Due now';
  const diffMs = nextReviewAt - now;
  const diffHrs = diffMs / (60 * 60 * 1000);
  if (diffHrs < 1) return `In ${Math.max(1, Math.round(diffMs / 60000))} min`;
  if (diffHrs < 24) return `In ${Math.round(diffHrs)} hrs`;
  const diffDays = Math.round(diffHrs / 24);
  if (diffDays === 1) return 'Tomorrow';
  return `In ${diffDays} days`;
}

export type SessionMode = 'daily-srs' | 'topic' | 'quick-mix' | 'weakest' | 'single';

export function buildStudyQueue(
  allQuestions: QuizQuestion[],
  cards: Record<string, CardProgress>,
  mode: SessionMode,
  options?: { topicId?: string; questionId?: string; maxNew?: number; maxTotal?: number }
): QuizQuestion[] {
  const now = Date.now();

  if (mode === 'single' && options?.questionId) {
    const found = allQuestions.find((q) => q.id === options.questionId);
    return found ? [found] : [];
  }

  if (mode === 'topic' && options?.topicId) {
    const topicQs = allQuestions.filter((q) => q.topicId === options.topicId);
    // Prioritize due cards, then learning, then new, then review/mastered
    return [...topicQs].sort((a, b) => {
      const ca = cards[a.id];
      const cb = cards[b.id];
      const rank = (c: CardProgress | undefined) => {
        if (isCardDue(c, now)) return 0;
        if (c?.status === 'learning') return 1;
        if (!c || c.status === 'new') return 2;
        if (c.status === 'review') return 3;
        return 4;
      };
      const ra = rank(ca);
      const rb = rank(cb);
      if (ra !== rb) return ra - rb;
      return a.numberInTopic - b.numberInTopic;
    });
  }

  if (mode === 'weakest') {
    const attempted = allQuestions.filter((q) => (cards[q.id]?.attemptCount ?? 0) > 0);
    if (attempted.length === 0) {
      return allQuestions.slice(0, 10);
    }
    return [...attempted]
      .sort((a, b) => {
        const ca = cards[a.id]!;
        const cb = cards[b.id]!;
        const accA = ca.correctCount / ca.attemptCount;
        const accB = cb.correctCount / cb.attemptCount;
        if (accA !== accB) return accA - accB;
        return cb.lapses - ca.lapses;
      })
      .slice(0, 15);
  }

  if (mode === 'quick-mix') {
    const pool = [...allQuestions];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    // Prefer due + new first, then fill to 10
    pool.sort((a, b) => {
      const dueA = isCardDue(cards[a.id], now) ? 0 : !cards[a.id] ? 1 : 2;
      const dueB = isCardDue(cards[b.id], now) ? 0 : !cards[b.id] ? 1 : 2;
      return dueA - dueB;
    });
    return pool.slice(0, options?.maxTotal ?? 10);
  }

  // Default: daily-srs (all due reviews sorted by most overdue + up to maxNew new cards)
  const maxNew = options?.maxNew ?? 12;
  const maxTotal = options?.maxTotal ?? 25;

  const dueCards = allQuestions
    .filter((q) => isCardDue(cards[q.id], now))
    .sort((a, b) => (cards[a.id]?.nextReviewAt ?? 0) - (cards[b.id]?.nextReviewAt ?? 0));

  const newCards = allQuestions.filter((q) => !cards[q.id] || cards[q.id].status === 'new');

  const combined = [...dueCards, ...newCards.slice(0, maxNew)].slice(0, maxTotal);

  // If everything is mastered and nothing is due yet, offer earliest upcoming reviews
  if (combined.length === 0) {
    return [...allQuestions]
      .sort((a, b) => (cards[a.id]?.nextReviewAt ?? 0) - (cards[b.id]?.nextReviewAt ?? 0))
      .slice(0, 10);
  }

  return combined;
}
