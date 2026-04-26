import { useCallback } from 'react';
import { useUserStore } from '../store/userStore';

export function useBookmark(cardId: string) {
  const bookmarks = useUserStore((s) => s.bookmarks);
  const toggleBookmark = useUserStore((s) => s.toggleBookmark);

  const isBookmarked = bookmarks.includes(cardId);

  const toggle = useCallback(() => {
    toggleBookmark(cardId);
  }, [cardId, toggleBookmark]);

  return { isBookmarked, toggle };
}
