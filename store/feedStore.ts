import { create } from 'zustand';
import { Card, CARDS, getCardsByInterests, shuffleCards } from '../data/cards';
import { CategoryId } from '../data/categories';

interface FeedState {
  cards: Card[];
  currentIndex: number;
  hiddenCategories: CategoryId[];
  isLoading: boolean;

  initFeed: (interests: CategoryId[]) => void;
  setCurrentIndex: (index: number) => void;
  hideCategory: (categoryId: CategoryId) => void;
  shuffleFeed: () => void;
  resetHidden: () => void;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  cards: [],
  currentIndex: 0,
  hiddenCategories: [],
  isLoading: false,

  initFeed: (interests) => {
    set({ isLoading: true });
    const { hiddenCategories } = get();
    let filtered = getCardsByInterests(interests);
    filtered = filtered.filter((c) => !hiddenCategories.includes(c.category));
    const shuffled = shuffleCards(filtered);
    set({ cards: shuffled, currentIndex: 0, isLoading: false });
  },

  setCurrentIndex: (index) => set({ currentIndex: index }),

  hideCategory: (categoryId) => {
    const { hiddenCategories, cards } = get();
    const next = [...hiddenCategories, categoryId];
    const filteredCards = cards.filter((c) => c.category !== categoryId);
    set({ hiddenCategories: next, cards: filteredCards });
  },

  shuffleFeed: () => {
    const { cards } = get();
    set({ cards: shuffleCards(cards), currentIndex: 0 });
  },

  resetHidden: () => {
    set({ hiddenCategories: [] });
  },
}));
