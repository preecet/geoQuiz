import React, { useMemo, useState } from 'react';
import { ArrowLeft, Play, Search } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import { CardProgress } from '../types';
import { formatRelativeDue, isCardDue } from '../utils/srs';

interface QuestionBankViewProps {
  cards: Record<string, CardProgress>;
  onBack: () => void;
  onPracticeQuestion: (questionId: string) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  cards,
  onBack,
  onPracticeQuestion,
}) => {
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const topicMap = useMemo(
    () => Object.fromEntries(TOPICS.map((t) => [t.id, t])),
    []
  );

  const filtered = useMemo(() => {
    const now = Date.now();
    const qLower = query.trim().toLowerCase();
    return QUESTIONS.filter((q) => {
      if (topicFilter !== 'all' && q.topicId !== topicFilter) return false;
      const card = cards[q.id];
      const status = !card ? 'new' : isCardDue(card, now) ? 'due' : card.status;
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (!qLower) return true;
      return (
        q.prompt.toLowerCase().includes(qLower) ||
        q.keyTerms.some((k) => k.toLowerCase().includes(qLower)) ||
        q.options.some((o) => o.text.toLowerCase().includes(qLower))
      );
    });
  }, [query, topicFilter, statusFilter, cards]);

  const now = Date.now();

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-stone-900">Question Bank</h1>
            <p className="text-xs text-stone-500">
              All {QUESTIONS.length} questions across {TOPICS.length} chapters with spaced-repetition status
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            id="question-search"
            name="questionSearch"
            aria-label="Search questions or key terms"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions or key terms…"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-teal-600 focus:bg-white focus:outline-none"
          />
        </div>
        <select
          id="topic-filter"
          name="topicFilter"
          aria-label="Filter by chapter"
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-teal-600 focus:bg-white focus:outline-none sm:col-span-4"
        >
          <option value="all">All 14 Chapters</option>
          {TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.chapterNumber}. {t.title}
            </option>
          ))}
        </select>
        <select
          id="status-filter"
          name="statusFilter"
          aria-label="Filter by spaced-repetition status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 focus:border-teal-600 focus:bg-white focus:outline-none sm:col-span-3"
        >
          <option value="all">All Statuses</option>
          <option value="due">Due Now</option>
          <option value="new">New (Unseen)</option>
          <option value="learning">Learning</option>
          <option value="review">Scheduled</option>
          <option value="mastered">Mastered</option>
        </select>
      </div>

      {/* List */}
      <div className="space-y-2.5">
        {filtered.map((q) => {
          const card = cards[q.id];
          const due = isCardDue(card, now);
          const topic = topicMap[q.topicId];
          let badgeText = 'New';
          let badgeStyle = 'bg-stone-100 text-stone-600';

          if (due) {
            badgeText = 'Due now';
            badgeStyle = 'bg-amber-100 text-amber-800';
          } else if (card?.status === 'mastered') {
            badgeText = 'Mastered';
            badgeStyle = 'bg-emerald-100 text-emerald-800';
          } else if (card?.status === 'review') {
            badgeText = formatRelativeDue(card.nextReviewAt, now);
            badgeStyle = 'bg-teal-50 text-teal-800';
          } else if (card?.status === 'learning') {
            badgeText = 'Learning';
            badgeStyle = 'bg-orange-100 text-orange-800';
          }

          return (
            <div
              key={q.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 transition hover:border-stone-300 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-medium text-stone-400">
                    Ch.{topic?.chapterNumber} · Q{q.numberInTopic}
                  </span>
                  <span className="text-stone-500">{topic?.title}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeStyle}`}>
                    {badgeText}
                  </span>
                  {card && card.attemptCount > 0 && (
                    <span className="font-mono text-[11px] text-stone-400">
                      {Math.round((card.correctCount / card.attemptCount) * 100)}% ({card.correctCount}/
                      {card.attemptCount})
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-stone-900">{q.prompt}</p>
              </div>
              <button
                onClick={() => onPracticeQuestion(q.id)}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-teal-600 hover:bg-teal-50 hover:text-teal-900 sm:self-center"
              >
                <Play className="h-3.5 w-3.5" />
                Practice
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white/60 py-12 text-center text-sm text-stone-500">
            No questions match those filters.
          </div>
        )}
      </div>
    </div>
  );
};
