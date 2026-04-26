import { Colors } from '../constants/theme';

export type CategoryId =
  | 'philosophy'
  | 'finance'
  | 'poetry'
  | 'technology'
  | 'motivation'
  | 'lesson'
  | 'quote'
  | 'science'
  | 'history'
  | 'psychology'
  | 'leadership';

export type CardType =
  | 'QUOTE'
  | 'BOOK_EXCERPT'
  | 'FACT'
  | 'POEM'
  | 'LESSON'
  | 'PHILOSOPHY';

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
  gradient: [string, string];
  accent: string;
  description: string;
}

export const CATEGORIES: Record<CategoryId, Category> = {
  philosophy: {
    id: 'philosophy',
    label: 'Philosophy',
    icon: 'infinite',
    gradient: Colors.gradients.philosophy,
    accent: Colors.accents.philosophy,
    description: 'Timeless wisdom and deep reflection',
  },
  finance: {
    id: 'finance',
    label: 'Finance',
    icon: 'trending-up',
    gradient: Colors.gradients.finance,
    accent: Colors.accents.finance,
    description: 'Build wealth, understand money',
  },
  poetry: {
    id: 'poetry',
    label: 'Poetry',
    icon: 'book',
    gradient: Colors.gradients.poetry,
    accent: Colors.accents.poetry,
    description: 'Words that move the soul',
  },
  technology: {
    id: 'technology',
    label: 'Technology',
    icon: 'hardware-chip',
    gradient: Colors.gradients.technology,
    accent: Colors.accents.technology,
    description: 'How our world is built',
  },
  motivation: {
    id: 'motivation',
    label: 'Motivation',
    icon: 'flash',
    gradient: Colors.gradients.motivation,
    accent: Colors.accents.motivation,
    description: 'Fuel for your ambitions',
  },
  lesson: {
    id: 'lesson',
    label: 'Life Lessons',
    icon: 'compass',
    gradient: Colors.gradients.lesson,
    accent: Colors.accents.lesson,
    description: 'Earned wisdom from lived experience',
  },
  quote: {
    id: 'quote',
    label: 'Quotes',
    icon: 'chatbubble-ellipses',
    gradient: Colors.gradients.quote,
    accent: Colors.accents.quote,
    description: 'Words worth remembering',
  },
  science: {
    id: 'science',
    label: 'Science',
    icon: 'flask',
    gradient: Colors.gradients.science,
    accent: Colors.accents.science,
    description: 'Curiosity meets discovery',
  },
  history: {
    id: 'history',
    label: 'History',
    icon: 'time',
    gradient: Colors.gradients.history,
    accent: Colors.accents.history,
    description: 'Lessons from those who came before',
  },
  psychology: {
    id: 'psychology',
    label: 'Psychology',
    icon: 'brain',
    gradient: Colors.gradients.psychology,
    accent: Colors.accents.psychology,
    description: 'Understanding the human mind',
  },
  leadership: {
    id: 'leadership',
    label: 'Leadership',
    icon: 'people',
    gradient: Colors.gradients.leadership,
    accent: Colors.accents.leadership,
    description: 'Leading with purpose and clarity',
  },
};

export const ALL_CATEGORY_IDS = Object.keys(CATEGORIES) as CategoryId[];

export const ONBOARDING_TOPICS: Array<{ id: CategoryId; emoji: string; label: string }> = [
  { id: 'philosophy', emoji: '🔮', label: 'Philosophy' },
  { id: 'technology', emoji: '💡', label: 'Technology' },
  { id: 'finance', emoji: '📈', label: 'Finance' },
  { id: 'poetry', emoji: '🌹', label: 'Poetry' },
  { id: 'history', emoji: '🏛️', label: 'History' },
  { id: 'science', emoji: '🔬', label: 'Science' },
  { id: 'motivation', emoji: '⚡', label: 'Motivation' },
  { id: 'lesson', emoji: '🧭', label: 'Life Lessons' },
  { id: 'leadership', emoji: '🦁', label: 'Leadership' },
  { id: 'psychology', emoji: '🧠', label: 'Psychology' },
  { id: 'quote', emoji: '💬', label: 'Quotes' },
];
