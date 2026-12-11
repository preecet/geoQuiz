import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { CardProgress, OptionKey, QuizQuestion, ReviewRating } from '../types';
import { computeNextIntervalDays, createInitialCardProgress, formatInterval } from '../utils/srs';
import { FossilRangeDiagram } from './FossilRangeDiagram';

interface QuizSessionProps {
  title: string;
  initialQueue: QuizQuestion[];
  cards: Record<string, CardProgress>;
  onRecordReview: (questionId: string, rating: ReviewRating, wasCorrect: boolean) => void;
  onExit: () => void;
}

interface SessionItem {
  question: QuizQuestion;
  isRequeued: boolean;
}

export const QuizSession: React.FC<QuizSessionProps> = ({
  title,
  initialQueue,
  cards,
  onRecordReview,
  onExit,
}) => {
  const [queue, setQueue] = useState<SessionItem[]>(() =>
    initialQueue.map((q) => ({ question: q, isRequeued: false }))
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<OptionKey[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    firstTryCorrect: 0,
    requeuedCount: 0,
  });

  const topicMap = useMemo(() => Object.fromEntries(TOPICS.map((t) => [t.id, t])), []);

  const currentItem = queue[index];
  const question = currentItem?.question;
  const isFinished = index >= queue.length;

  const isAnswerCorrect = useMemo(() => {
    if (!question || selected.length === 0) return false;
    if (question.answerMode === 'multi') {
      if (selected.length !== question.correctAnswers.length) return false;
      return question.correctAnswers.every((k) => selected.includes(k));
    }
    // single or either
    return selected.length === 1 && question.correctAnswers.includes(selected[0]);
  }, [question, selected]);

  const cardProgress = question
    ? cards[question.id] ?? createInitialCardProgress(question.id)
    : null;

  const intervalPreviews = useMemo(() => {
    if (!cardProgress) return null;
    return {
      again: formatInterval(computeNextIntervalDays(cardProgress, 'again').intervalDays),
      hard: formatInterval(computeNextIntervalDays(cardProgress, 'hard').intervalDays),
      good: formatInterval(computeNextIntervalDays(cardProgress, 'good').intervalDays),
      easy: formatInterval(computeNextIntervalDays(cardProgress, 'easy').intervalDays),
    };
  }, [cardProgress]);

  const handleOptionClick = useCallback(
    (key: OptionKey) => {
      if (submitted || !question) return;
      if (question.answerMode === 'multi') {
        setSelected((prev) =>
          prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
        );
      } else {
        setSelected([key]);
        setSubmitted(true);
      }
    },
    [submitted, question]
  );

  const handleSubmitMulti = useCallback(() => {
    if (submitted || !question || selected.length === 0) return;
    setSubmitted(true);
  }, [submitted, question, selected.length]);

  const handleRate = useCallback(
    (rating: ReviewRating) => {
      if (!question || !submitted) return;
      onRecordReview(question.id, rating, isAnswerCorrect);

      setSessionStats((prev) => ({
        reviewed: prev.reviewed + 1,
        firstTryCorrect:
          prev.firstTryCorrect + (!currentItem.isRequeued && isAnswerCorrect ? 1 : 0),
        requeuedCount: prev.requeuedCount + (rating === 'again' ? 1 : 0),
      }));

      if (rating === 'again') {
        // Re-insert this card 2-3 cards ahead in the current session for immediate active reinforcement
        setQueue((prevQueue) => {
          const next = [...prevQueue];
          const insertAt = Math.min(index + 3, next.length);
          next.splice(insertAt, 0, { question, isRequeued: true });
          return next;
        });
      }

      setIndex((i) => i + 1);
      setSelected([]);
      setSubmitted(false);
    },
    [question, submitted, onRecordReview, isAnswerCorrect, currentItem, index]
  );

  // Keyboard shortcuts for snappy study flow
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isFinished || !question) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const lower = e.key.toLowerCase();
      if (!submitted) {
        if (lower === 'a' || lower === 'b' || lower === 'c' || lower === 'd') {
          handleOptionClick(lower as OptionKey);
        } else if (e.key === 'Enter' && question.answerMode === 'multi' && selected.length > 0) {
          e.preventDefault();
          handleSubmitMulti();
        }
      } else {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2' && isAnswerCorrect) handleRate('hard');
        else if (e.key === '3' && isAnswerCorrect) handleRate('good');
        else if (e.key === '4' && isAnswerCorrect) handleRate('easy');
        else if (e.key === 'Enter') {
          e.preventDefault();
          handleRate(isAnswerCorrect ? 'good' : 'again');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isFinished,
    question,
    submitted,
    selected.length,
    isAnswerCorrect,
    handleOptionClick,
    handleSubmitMulti,
    handleRate,
  ]);

  if (isFinished) {
    const uniqueCount = initialQueue.length;
    const accuracy =
      uniqueCount > 0 ? Math.round((sessionStats.firstTryCorrect / uniqueCount) * 100) : 0;

    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <Trophy className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-semibold text-stone-900">Session Complete</h1>
          <p className="mt-2 text-sm text-stone-600">
            Great work on <span className="font-semibold text-stone-800">{title}</span>. Your
            spaced-repetition intervals have been updated.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
              <div className="font-mono text-2xl font-bold text-stone-900">
                {sessionStats.reviewed}
              </div>
              <div className="mt-1 text-xs font-medium text-stone-500">Reviews Completed</div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
              <div className="font-mono text-2xl font-bold text-teal-700">{accuracy}%</div>
              <div className="mt-1 text-xs font-medium text-stone-500">First-Try Accuracy</div>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
              <div className="font-mono text-2xl font-bold text-amber-700">
                {sessionStats.requeuedCount}
              </div>
              <div className="mt-1 text-xs font-medium text-stone-500">Reinforced Cards</div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={onExit}
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Return to Dashboard
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const topic = topicMap[question.topicId];
  const progressPct = Math.round((index / queue.length) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      {/* Top session bar */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <button
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Exit
        </button>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between text-xs text-stone-500">
            <span className="truncate font-medium text-stone-700">{title}</span>
            <span className="ml-2 shrink-0 font-mono">
              {index + 1} / {queue.length}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
        {/* Card metadata pills */}
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
            <BookOpen className="h-3 w-3 text-stone-500" />
            Ch.{topic?.chapterNumber}: {topic?.title}
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-1 font-mono text-[11px] text-stone-500">
            Q{question.numberInTopic}
          </span>
          {currentItem.isRequeued ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-800">
              <RefreshCw className="h-3 w-3" />
              Re-queued for reinforcement
            </span>
          ) : cardProgress?.status === 'new' ? (
            <span className="rounded-full bg-sky-50 px-2.5 py-1 font-semibold text-sky-700">
              New card
            </span>
          ) : cardProgress?.status === 'mastered' ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
              Mastered · {formatInterval(cardProgress.intervalDays)}
            </span>
          ) : (
            <span className="rounded-full bg-teal-50 px-2.5 py-1 font-semibold text-teal-700">
              Review · Rep #{cardProgress?.repetitions ?? 0}
            </span>
          )}
          {question.answerMode === 'multi' && (
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700">
              Select all that apply
            </span>
          )}
        </div>

        {/* Prompt */}
        <h2 className="text-xl leading-snug font-semibold text-stone-900 sm:text-2xl">
          {question.prompt}
        </h2>

        {/* Optional Diagram (Figure 12.7) */}
        {question.diagramType === 'fossil-range-12-7' && (
          <FossilRangeDiagram revealOverlap={submitted} />
        )}

        {/* Options */}
        <div className="mt-6 space-y-2.5">
          {question.options.map((opt) => {
            const isSelected = selected.includes(opt.key);
            const isCorrectOption = question.correctAnswers.includes(opt.key);

            let cardStyle =
              'border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50/70 text-stone-800';
            let keyStyle = 'border-stone-300 bg-stone-50 text-stone-600';

            if (!submitted && isSelected) {
              cardStyle = 'border-teal-600 bg-teal-50/60 text-teal-950 ring-1 ring-teal-600/20';
              keyStyle = 'border-teal-600 bg-teal-600 text-white';
            } else if (submitted) {
              if (isCorrectOption) {
                cardStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                keyStyle = 'border-emerald-600 bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectOption) {
                cardStyle = 'border-rose-400 bg-rose-50/70 text-rose-950';
                keyStyle = 'border-rose-500 bg-rose-500 text-white';
              } else {
                cardStyle = 'border-stone-200/80 bg-stone-50/40 text-stone-400';
                keyStyle = 'border-stone-200 bg-stone-100 text-stone-400';
              }
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={submitted}
                onClick={() => handleOptionClick(opt.key)}
                className={`flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition sm:p-4 ${cardStyle} ${
                  submitted ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold uppercase transition ${keyStyle}`}
                >
                  {opt.key}
                </span>
                <span className="flex-1 text-sm leading-relaxed font-medium sm:text-[15px]">
                  {opt.text}
                </span>
                {submitted && isCorrectOption && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {submitted && isSelected && !isCorrectOption && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                )}
              </button>
            );
          })}
        </div>

        {/* Multi-select submit button */}
        {!submitted && question.answerMode === 'multi' && (
          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs text-stone-500">
              Choose every correct option, then check your answer.
            </span>
            <button
              type="button"
              onClick={handleSubmitMulti}
              disabled={selected.length === 0}
              className="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:opacity-40"
            >
              Check Answer
            </button>
          </div>
        )}

        {/* Hint for keyboard shortcuts before answering */}
        {!submitted && question.answerMode !== 'multi' && (
          <p className="mt-4 text-right text-[11px] text-stone-400">
            Tip: Press <kbd className="rounded border border-stone-200 px-1 font-mono">A</kbd>–
            <kbd className="rounded border border-stone-200 px-1 font-mono">D</kbd> to answer
          </p>
        )}

        {/* A-Level Explanation + Spaced Repetition Rating Bar */}
        {submitted && (
          <div className="mt-6 space-y-5 border-t border-stone-200 pt-6">
            {/* Result banner */}
            <div
              className={`flex items-start gap-3 rounded-2xl p-4 ${
                isAnswerCorrect
                  ? 'border border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border border-rose-200 bg-rose-50/70 text-rose-950'
              }`}
            >
              {isAnswerCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              )}
              <div>
                <div className="text-sm font-bold">
                  {isAnswerCorrect
                    ? 'Correct!'
                    : `Not quite — correct answer: ${question.correctAnswers
                        .map((k) => k.toUpperCase())
                        .join(question.answerMode === 'either' ? ' or ' : ', ')}`}
                </div>
                <p className="mt-0.5 text-xs opacity-85">
                  {isAnswerCorrect
                    ? 'Review the A-level notes below, then rate how easily you recalled this.'
                    : 'Read the A-level explanation carefully — re-queueing will test you again shortly in this session.'}
                </p>
              </div>
            </div>

            {/* A-Level Explanation Box */}
            <div className="rounded-2xl border border-stone-200 bg-[#FAF8F5] p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800">
                <Lightbulb className="h-4 w-4 text-teal-700" />
                A-Level Explanation
              </div>
              <p className="text-sm leading-relaxed text-stone-800">{question.explanation}</p>

              <div className="mt-4 border-t border-stone-200/80 pt-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-stone-600">
                  <HelpCircle className="h-3.5 w-3.5 text-stone-500" />
                  Why the other options don’t fit
                </div>
                <p className="text-xs leading-relaxed text-stone-600">{question.distractorNote}</p>
              </div>

              {question.keyTerms.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {question.keyTerms.map((term) => (
                    <span
                      key={term}
                      className="rounded-lg border border-stone-200 bg-white px-2 py-0.5 text-[11px] font-medium text-stone-700"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Spaced Repetition Scheduler Buttons */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700">
                  <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                  Schedule next repetition
                </span>
                <span className="text-[11px] text-stone-400">
                  Press <kbd className="rounded border border-stone-200 px-1 font-mono">1</kbd>–
                  <kbd className="rounded border border-stone-200 px-1 font-mono">4</kbd> or{' '}
                  <kbd className="rounded border border-stone-200 px-1 font-mono">Enter</kbd>
                </span>
              </div>

              {isAnswerCorrect && intervalPreviews ? (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <button
                    onClick={() => handleRate('again')}
                    className="flex flex-col items-center rounded-xl border border-rose-200 bg-rose-50/50 px-3 py-2.5 text-rose-900 transition hover:bg-rose-100/70"
                  >
                    <span className="text-xs font-bold">Again</span>
                    <span className="mt-0.5 font-mono text-[11px] text-rose-700">
                      {intervalPreviews.again}
                    </span>
                  </button>
                  <button
                    onClick={() => handleRate('hard')}
                    className="flex flex-col items-center rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2.5 text-amber-950 transition hover:bg-amber-100/80"
                  >
                    <span className="text-xs font-bold">Hard</span>
                    <span className="mt-0.5 font-mono text-[11px] text-amber-800">
                      {intervalPreviews.hard}
                    </span>
                  </button>
                  <button
                    onClick={() => handleRate('good')}
                    className="flex flex-col items-center rounded-xl border-2 border-teal-600 bg-teal-600 px-3 py-2.5 text-white shadow-xs transition hover:bg-teal-700"
                  >
                    <span className="text-xs font-bold">Good</span>
                    <span className="mt-0.5 font-mono text-[11px] text-teal-100">
                      {intervalPreviews.good}
                    </span>
                  </button>
                  <button
                    onClick={() => handleRate('easy')}
                    className="flex flex-col items-center rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2.5 text-emerald-950 transition hover:bg-emerald-100/80"
                  >
                    <span className="text-xs font-bold">Easy</span>
                    <span className="mt-0.5 font-mono text-[11px] text-emerald-700">
                      {intervalPreviews.easy}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    onClick={() => handleRate('again')}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Re-queue in this session (Recommended)
                  </button>
                  <button
                    onClick={() => handleRate('hard')}
                    className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-xs font-semibold text-stone-600 transition hover:bg-stone-50"
                  >
                    Skip re-queue ({intervalPreviews?.hard ?? '12 hrs'})
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
