import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';
import { MealSummary } from '../types';

export const storageService = {
  getFavorites: async (): Promise<MealSummary[]> => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveFavorite: async (meal: MealSummary): Promise<boolean> => {
    try {
      const favorites = await storageService.getFavorites();
      const exists = favorites.some(f => f.idMeal === meal.idMeal);
      if (!exists) {
        const updated = [...favorites, meal];
        await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
      }
      return true;
    } catch {
      return false;
    }
  },

  removeFavorite: async (mealId: string): Promise<boolean> => {
    try {
      const favorites = await storageService.getFavorites();
      const updated = favorites.filter(f => f.idMeal !== mealId);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  },

  isFavorite: async (mealId: string): Promise<boolean> => {
    try {
      const favorites = await storageService.getFavorites();
      return favorites.some(f => f.idMeal === mealId);
    } catch {
      return false;
    }
  },

  clearAllFavorites: async (): Promise<boolean> => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.FAVORITES);
      return true;
    } catch {
      return false;
    }
  },
};
