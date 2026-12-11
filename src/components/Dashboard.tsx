import React, { useMemo } from 'react';
import {
  BookMarked,
  Brain,
  ChevronRight,
  Flame,
  Layers,
  Play,
  Shuffle,
  Target,
  TrendingUp,
} from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { LearnerProfile } from '../types';
import { isCardDue, SessionMode } from '../utils/srs';

interface DashboardProps {
  profile: LearnerProfile;
  onStartSession: (mode: SessionMode, topicId?: string) => void;
  onOpenBank: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  profile,
  onStartSession,
  onOpenBank,
}) => {
  const now = Date.now();

  const stats = useMemo(() => {
    let dueCount = 0;
    let masteredCount = 0;
    let newCount = 0;
    let totalCorrect = 0;
    let totalAttempts = 0;

    for (const q of QUESTIONS) {
      const card = profile.cards[q.id];
      if (!card || card.status === 'new') {
        newCount += 1;
      } else {
        if (isCardDue(card, now)) dueCount += 1;
        if (card.status === 'mastered') masteredCount += 1;
        totalCorrect += card.correctCount;
        totalAttempts += card.attemptCount;
      }
    }

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
    return {
      total: QUESTIONS.length,
      dueCount,
      masteredCount,
      newCount,
      studiedCount: QUESTIONS.length - newCount,
      accuracy,
    };
  }, [profile.cards, now]);

  const topicStats = useMemo(() => {
    return TOPICS.map((topic) => {
      const qs = QUESTIONS.filter((q) => q.topicId === topic.id);
      let due = 0;
      let mastered = 0;
      let seen = 0;
      for (const q of qs) {
        const c = profile.cards[q.id];
        if (c && c.status !== 'new') {
          seen += 1;
          if (isCardDue(c, now)) due += 1;
          if (c.status === 'mastered') mastered += 1;
        }
      }
      return {
        topic,
        total: qs.length,
        due,
        mastered,
        seen,
      };
    });
  }, [profile.cards, now]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Hero Banner */}
      <section className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              <Brain className="h-3.5 w-3.5" />
              A-Level Geology · SM-2 Spaced Repetition
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Master all {stats.total} Geology Fact-Checks
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Questions you miss return within the same session for active reinforcement, while
              concepts you recall cleanly are spaced out over days and weeks—each backed by an
              A-level explanation.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                onClick={() => onStartSession('daily-srs')}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800"
              >
                <Play className="h-4 w-4 fill-current" />
                {stats.dueCount > 0
                  ? `Study Due Queue (${stats.dueCount} due)`
                  : stats.newCount > 0
                    ? 'Start Spaced-Repetition Session'
                    : 'Review Upcoming Cards'}
              </button>
              <button
                onClick={() => onStartSession('quick-mix')}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
              >
                <Shuffle className="h-4 w-4 text-stone-600" />
                Quick 10-Card Mix
              </button>
              {stats.studiedCount > 0 && (
                <button
                  onClick={() => onStartSession('weakest')}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  <Target className="h-4 w-4 text-amber-600" />
                  Weakest Cards
                </button>
              )}
            </div>
          </div>

          {/* 2x2 Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 sm:w-full lg:w-[340px] lg:shrink-0">
            <div className="rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Due Now</span>
                <Layers className="h-3.5 w-3.5 text-amber-600" />
              </div>
              <div className="mt-1.5 font-mono text-2xl font-bold text-stone-900">
                {stats.dueCount}
              </div>
              <div className="mt-0.5 text-[11px] text-stone-500">{stats.newCount} unseen</div>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Mastered</span>
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
              </div>
              <div className="mt-1.5 font-mono text-2xl font-bold text-emerald-700">
                {stats.masteredCount}
                <span className="text-sm font-normal text-stone-400">/{stats.total}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-stone-500">
                {stats.studiedCount} studied so far
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Accuracy</span>
                <Target className="h-3.5 w-3.5 text-teal-600" />
              </div>
              <div className="mt-1.5 font-mono text-2xl font-bold text-stone-900">
                {stats.accuracy !== null ? `${stats.accuracy}%` : '—'}
              </div>
              <div className="mt-0.5 text-[11px] text-stone-500">All-time recall</div>
            </div>

            <div className="rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-stone-500">
                <span>Streak</span>
                <Flame className="h-3.5 w-3.5 text-orange-500" />
              </div>
              <div className="mt-1.5 font-mono text-2xl font-bold text-stone-900">
                {profile.dailyStreak}
                <span className="ml-1 text-xs font-normal text-stone-500">
                  {profile.dailyStreak === 1 ? 'day' : 'days'}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-stone-500">Daily habit</div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics Grid Header */}
      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-stone-900">Study by Chapter</h2>
          <p className="text-xs text-stone-500">
            14 Fact-Check quizzes in syllabus order — pick any topic for focused revision
          </p>
        </div>
        <button
          onClick={onOpenBank}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          <BookMarked className="h-3.5 w-3.5 text-teal-700" />
          Browse All {stats.total} Questions
        </button>
      </div>

      {/* 14 Topic Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {topicStats.map(({ topic, total, due, mastered, seen }) => {
          const masteredPct = Math.round((mastered / total) * 100);
          const seenPct = Math.round((seen / total) * 100);

          return (
            <button
              key={topic.id}
              onClick={() => onStartSession('topic', topic.id)}
              className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-teal-600/60 hover:shadow-md"
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-stone-600">
                    Chapter {String(topic.chapterNumber).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {due > 0 && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                        {due} due
                      </span>
                    )}
                    <span className="font-mono text-[11px] text-stone-400">{total} Qs</span>
                  </div>
                </div>

                <h3 className="text-base font-semibold text-stone-900 transition group-hover:text-teal-800">
                  {topic.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
                  {topic.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100">
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-stone-500">
                    {mastered}/{total} mastered
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-teal-700 opacity-80 transition group-hover:opacity-100">
                    Practice
                    <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-teal-200 transition-all"
                    style={{ width: `${seenPct}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-teal-600 transition-all"
                    style={{ width: `${masteredPct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
