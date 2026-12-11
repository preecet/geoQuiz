import { useCallback, useMemo, useState } from 'react';
import { BookMarked, Compass, User } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { ProfileModal } from './components/ProfileModal';
import { QuestionBankView } from './components/QuestionBankView';
import { QuizSession } from './components/QuizSession';
import { QUESTIONS } from './data/questions';
import { TOPICS } from './data/topics';
import { AppStorage, LearnerProfile, QuizQuestion, ReviewRating } from './types';
import { buildStudyQueue, scheduleCardReview, SessionMode } from './utils/srs';
import { createProfile, loadStorage, saveStorage, updateStreakOnAnswer } from './utils/storage';

type ViewState =
  | { type: 'dashboard' }
  | { type: 'bank' }
  | { type: 'session'; title: string; queue: QuizQuestion[]; sessionKey: number };

export function App() {
  const [storage, setStorage] = useState<AppStorage>(() => loadStorage());
  const [view, setView] = useState<ViewState>({ type: 'dashboard' });
  const [showProfileModal, setShowProfileModal] = useState(false);

  const activeProfile: LearnerProfile = useMemo(
    () => storage.profiles[storage.activeProfileId] ?? Object.values(storage.profiles)[0],
    [storage]
  );

  const updateStorage = useCallback((updater: (prev: AppStorage) => AppStorage) => {
    setStorage((prev) => {
      const next = updater(prev);
      saveStorage(next);
      return next;
    });
  }, []);

  const handleStartSession = useCallback(
    (mode: SessionMode, topicId?: string) => {
      const queue = buildStudyQueue(QUESTIONS, activeProfile.cards, mode, { topicId });
      if (queue.length === 0) return;

      let title = 'Daily Spaced Repetition';
      if (mode === 'topic' && topicId) {
        const topic = TOPICS.find((t) => t.id === topicId);
        title = topic ? `Ch.${topic.chapterNumber}: ${topic.title}` : 'Topic Practice';
      } else if (mode === 'quick-mix') {
        title = 'Quick 10-Card Mix';
      } else if (mode === 'weakest') {
        title = 'Weakest Cards Focus';
      }

      setView({
        type: 'session',
        title,
        queue,
        sessionKey: Date.now(),
      });
    },
    [activeProfile.cards]
  );

  const handlePracticeSingleQuestion = useCallback(
    (questionId: string) => {
      const queue = buildStudyQueue(QUESTIONS, activeProfile.cards, 'single', { questionId });
      if (queue.length === 0) return;
      const q = queue[0];
      const topic = TOPICS.find((t) => t.id === q.topicId);
      setView({
        type: 'session',
        title: topic ? `${topic.title} — Q${q.numberInTopic}` : 'Single Card Review',
        queue,
        sessionKey: Date.now(),
      });
    },
    [activeProfile.cards]
  );

  const handleRecordReview = useCallback(
    (questionId: string, rating: ReviewRating, wasCorrect: boolean) => {
      updateStorage((prev) => {
        const profile = prev.profiles[prev.activeProfileId];
        if (!profile) return prev;

        const updatedCard = scheduleCardReview(
          profile.cards[questionId],
          questionId,
          rating,
          wasCorrect
        );
        const streak = updateStreakOnAnswer(profile);

        return {
          ...prev,
          profiles: {
            ...prev.profiles,
            [profile.id]: {
              ...profile,
              dailyStreak: streak.dailyStreak,
              lastStudyDate: streak.lastStudyDate,
              totalAnswered: profile.totalAnswered + 1,
              cards: {
                ...profile.cards,
                [questionId]: updatedCard,
              },
            },
          },
        };
      });
    },
    [updateStorage]
  );

  const handleSwitchProfile = useCallback(
    (profileId: string) => {
      updateStorage((prev) => ({
        ...prev,
        activeProfileId: profileId,
      }));
      setView({ type: 'dashboard' });
    },
    [updateStorage]
  );

  const handleCreateProfile = useCallback(
    (name: string) => {
      const profile = createProfile(name);
      updateStorage((prev) => ({
        ...prev,
        activeProfileId: profile.id,
        profiles: {
          ...prev.profiles,
          [profile.id]: profile,
        },
      }));
      setView({ type: 'dashboard' });
    },
    [updateStorage]
  );

  const handleResetProfile = useCallback(() => {
    updateStorage((prev) => {
      const profile = prev.profiles[prev.activeProfileId];
      if (!profile) return prev;
      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [profile.id]: {
            ...profile,
            dailyStreak: 0,
            lastStudyDate: null,
            totalAnswered: 0,
            cards: {},
          },
        },
      };
    });
  }, [updateStorage]);

  const handleImportProfile = useCallback(
    (imported: LearnerProfile) => {
      const id = `profile_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const sanitized: LearnerProfile = {
        id,
        name: imported.name || 'Imported Profile',
        createdAt: imported.createdAt || Date.now(),
        dailyStreak: imported.dailyStreak || 0,
        lastStudyDate: imported.lastStudyDate || null,
        totalAnswered: imported.totalAnswered || 0,
        cards: imported.cards || {},
      };
      updateStorage((prev) => ({
        ...prev,
        activeProfileId: id,
        profiles: {
          ...prev.profiles,
          [id]: sanitized,
        },
      }));
      setView({ type: 'dashboard' });
    },
    [updateStorage]
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            onClick={() => setView({ type: 'dashboard' })}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-lg leading-none font-semibold text-stone-900">
                GeoRecall
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-stone-500">
                A-Level Geology Revision
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setView({ type: 'bank' })}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                view.type === 'bank'
                  ? 'border-teal-600 bg-teal-50 text-teal-900'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Question Bank</span>
            </button>

            <button
              onClick={() => setShowProfileModal(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              <User className="h-3.5 w-3.5 text-teal-700" />
              <span className="max-w-[110px] truncate">{activeProfile.name}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-16">
        {view.type === 'dashboard' && (
          <Dashboard
            profile={activeProfile}
            onStartSession={handleStartSession}
            onOpenBank={() => setView({ type: 'bank' })}
          />
        )}

        {view.type === 'bank' && (
          <QuestionBankView
            cards={activeProfile.cards}
            onBack={() => setView({ type: 'dashboard' })}
            onPracticeQuestion={handlePracticeSingleQuestion}
          />
        )}

        {view.type === 'session' && (
          <QuizSession
            key={view.sessionKey}
            title={view.title}
            initialQueue={view.queue}
            cards={activeProfile.cards}
            onRecordReview={handleRecordReview}
            onExit={() => setView({ type: 'dashboard' })}
          />
        )}
      </main>

      {showProfileModal && (
        <ProfileModal
          storage={storage}
          activeProfile={activeProfile}
          onClose={() => setShowProfileModal(false)}
          onSwitchProfile={handleSwitchProfile}
          onCreateProfile={handleCreateProfile}
          onResetProfile={handleResetProfile}
          onImportProfile={handleImportProfile}
        />
      )}
    </div>
  );
}

export default App;
