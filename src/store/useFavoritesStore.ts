import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoriteIds: [],
      toggleFavorite: (id: string) =>
        set((state) => {
          const exists = state.favoriteIds.includes(id);
          return {
            favoriteIds: exists
              ? state.favoriteIds.filter((favId) => favId !== id)
              : [...state.favoriteIds, id],
          };
        }),
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: (state) => ({ favoriteIds: state.favoriteIds }),
    }
  )
);

export function isCoinFavorite(favoriteIds: string[], coinId: string): boolean {
  return coinId ? favoriteIds.includes(coinId) : false;
}