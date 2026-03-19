import { ENDPOINTS } from '../constants';
import {
  MealsResponse,
  MealSummaryResponse,
  CategoriesResponse,
  AreasResponse,
  Meal,
  MealSummary,
  Category,
  Area,
} from '../types';

const fetchWithTimeout = async (url: string, timeout = 10000): Promise<Response> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data as T;
};

export const apiService = {
  searchMealsByName: async (name: string): Promise<MealSummary[]> => {
    const response = await fetchWithTimeout(`${ENDPOINTS.SEARCH_BY_NAME}${encodeURIComponent(name)}`);
    const data = await handleResponse<MealSummaryResponse>(response);
    return data.meals || [];
  },

  searchMealsByFirstLetter: async (letter: string): Promise<Meal[]> => {
    const response = await fetchWithTimeout(`${ENDPOINTS.SEARCH_BY_FIRST_LETTER}${letter}`);
    const data = await handleResponse<MealsResponse>(response);
    return data.meals || [];
  },

  getMealById: async (id: string): Promise<Meal | null> => {
    const response = await fetchWithTimeout(`${ENDPOINTS.LOOKUP_BY_ID}${id}`);
    const data = await handleResponse<MealsResponse>(response);
    return data.meals ? data.meals[0] : null;
  },

  getRandomMeal: async (): Promise<Meal | null> => {
    const response = await fetchWithTimeout(ENDPOINTS.RANDOM_MEAL);
    const data = await handleResponse<MealsResponse>(response);
    return data.meals ? data.meals[0] : null;
  },

  getCategories: async (): Promise<Category[]> => {
    const response = await fetchWithTimeout(ENDPOINTS.CATEGORIES);
    const data = await handleResponse<CategoriesResponse>(response);
    return data.categories || [];
  },

  getAreas: async (): Promise<Area[]> => {
    const response = await fetchWithTimeout(ENDPOINTS.AREAS);
    const data = await handleResponse<AreasResponse>(response);
    return data.meals || [];
  },

  filterByCategory: async (category: string): Promise<MealSummary[]> => {
    const response = await fetchWithTimeout(`${ENDPOINTS.FILTER_BY_CATEGORY}${encodeURIComponent(category)}`);
    const data = await handleResponse<MealSummaryResponse>(response);
    return data.meals || [];
  },

  filterByArea: async (area: string): Promise<MealSummary[]> => {
    const response = await fetchWithTimeout(`${ENDPOINTS.FILTER_BY_AREA}${encodeURIComponent(area)}`);
    const data = await handleResponse<MealSummaryResponse>(response);
    return data.meals || [];
  },

  filterByIngredient: async (ingredient: string): Promise<MealSummary[]> => {
    const response = await fetchWithTimeout(`${ENDPOINTS.FILTER_BY_INGREDIENT}${encodeURIComponent(ingredient)}`);
    const data = await handleResponse<MealSummaryResponse>(response);
    return data.meals || [];
  },
};