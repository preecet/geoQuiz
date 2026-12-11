import { AppStorage, LearnerProfile } from '../types';

const STORAGE_KEY = 'georecall_alevel_srs_v1';

export function getTodayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createProfile(name: string): LearnerProfile {
  const id = `profile_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  return {
    id,
    name: name.trim() || 'Student',
    createdAt: Date.now(),
    dailyStreak: 0,
    lastStudyDate: null,
    totalAnswered: 0,
    cards: {},
  };
}

export function loadStorage(): AppStorage {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppStorage;
      if (parsed && parsed.profiles && parsed.activeProfileId && parsed.profiles[parsed.activeProfileId]) {
        return parsed;
      }
    }
  } catch {
    // Fall back to fresh storage
  }

  const defaultProfile = createProfile('My Study Profile');
  const fresh: AppStorage = {
    version: 1,
    activeProfileId: defaultProfile.id,
    profiles: { [defaultProfile.id]: defaultProfile },
  };
  saveStorage(fresh);
  return fresh;
}

export function saveStorage(data: AppStorage): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function updateStreakOnAnswer(profile: LearnerProfile): {
  dailyStreak: number;
  lastStudyDate: string;
} {
  const today = getTodayIsoDate();
  if (profile.lastStudyDate === today) {
    return { dailyStreak: Math.max(1, profile.dailyStreak), lastStudyDate: today };
  }

  if (profile.lastStudyDate) {
    const prev = new Date(`${profile.lastStudyDate}T00:00:00`);
    const curr = new Date(`${today}T00:00:00`);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / (24 * 60 * 60 * 1000));
    if (diffDays === 1) {
      return { dailyStreak: profile.dailyStreak + 1, lastStudyDate: today };
    }
  }

  return { dailyStreak: 1, lastStudyDate: today };
}
