import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CategoryId } from '../data/categories';

const STORAGE_KEY = 'mindscroll_user';

interface UserState {
  // Preferences
  interests: CategoryId[];
  hasCompletedOnboarding: boolean;
  darkMode: boolean;
  textSize: 'sm' | 'md' | 'lg';
  notificationsEnabled: boolean;

  // Progress
  bookmarks: string[];
  readHistory: string[];
  dailyGoal: number;
  dailyRead: number;
  lastReadDate: string;
  streakDays: number;
  totalRead: number;

  // Actions
  setInterests: (interests: CategoryId[]) => void;
  completeOnboarding: () => void;
  toggleBookmark: (cardId: string) => void;
  markRead: (cardId: string) => void;
  setDailyGoal: (goal: number) => void;
  setDarkMode: (enabled: boolean) => void;
  setTextSize: (size: 'sm' | 'md' | 'lg') => void;
  hydrate: () => Promise<void>;
  _persist: () => Promise<void>;
}

const today = () => new Date().toISOString().split('T')[0];

export const useUserStore = create<UserState>((set, get) => ({
  interests: [],
  hasCompletedOnboarding: false,
  darkMode: true,
  textSize: 'md',
  notificationsEnabled: false,
  bookmarks: [],
  readHistory: [],
  dailyGoal: 10,
  dailyRead: 0,
  lastReadDate: '',
  streakDays: 0,
  totalRead: 0,

  setInterests: (interests: CategoryId[]) => {
    set({ interests });
    get()._persist();
  },

  completeOnboarding: () => {
    set({ hasCompletedOnboarding: true });
    get()._persist();
  },

  toggleBookmark: (cardId: string) => {
    const { bookmarks } = get();
    const next = bookmarks.includes(cardId)
      ? bookmarks.filter((id) => id !== cardId)
      : [...bookmarks, cardId];
    set({ bookmarks: next });
    get()._persist();
  },

  markRead: (cardId: string) => {
    const { readHistory, dailyRead, lastReadDate, streakDays, totalRead } = get();
    if (readHistory.includes(cardId)) return;

    const todayStr = today();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    let newStreak = streakDays;
    let newDailyRead = dailyRead;

    if (lastReadDate === todayStr) {
      newDailyRead = dailyRead + 1;
    } else if (lastReadDate === yesterdayStr) {
      newDailyRead = 1;
      newStreak = streakDays + 1;
    } else {
      newDailyRead = 1;
      newStreak = lastReadDate === '' ? 1 : 1;
    }

    set({
      readHistory: [...readHistory, cardId],
      dailyRead: newDailyRead,
      lastReadDate: todayStr,
      streakDays: newStreak,
      totalRead: totalRead + 1,
    });
    get()._persist();
  },

  setDailyGoal: (goal: number) => {
    set({ dailyGoal: goal });
    get()._persist();
  },

  setDarkMode: (enabled: boolean) => {
    set({ darkMode: enabled });
    get()._persist();
  },

  setTextSize: (size: 'sm' | 'md' | 'lg') => {
    set({ textSize: size });
    get()._persist();
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        set(saved);
      }
    } catch (_) {}
  },

  _persist: async () => {
    const {
      interests, hasCompletedOnboarding, darkMode, textSize,
      notificationsEnabled, bookmarks, readHistory, dailyGoal,
      dailyRead, lastReadDate, streakDays, totalRead,
    } = get();
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
        interests, hasCompletedOnboarding, darkMode, textSize,
        notificationsEnabled, bookmarks, readHistory, dailyGoal,
        dailyRead, lastReadDate, streakDays, totalRead,
      }));
    } catch (_) {}
  },
}));
