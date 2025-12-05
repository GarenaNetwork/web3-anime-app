import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'ninja-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch {
        setFavorites([]);
      }
    }
  }, []);

  const toggleFavorite = useCallback((characterId: string) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(characterId)
        ? prev.filter(id => id !== characterId)
        : [...prev, characterId];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((characterId: string) => {
    return favorites.includes(characterId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    localStorage.removeItem(FAVORITES_KEY);
  }, []);

  return { favorites, toggleFavorite, isFavorite, clearFavorites };
};
