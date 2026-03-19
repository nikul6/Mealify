import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Meal, MealSummary, Category } from '../../types';
import { apiService } from '../../utils/api';

interface MealsState {
  searchResults: MealSummary[];
  searchQuery: string;
  searchStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  searchError: string | null;
  featuredMeal: Meal | null;
  featuredStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  featuredError: string | null;
  topPicks: Meal[];
  topPicksStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  topPicksError: string | null;
  categories: Category[];
  categoriesStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  categoriesError: string | null;
  mealsByCategory: MealSummary[];
  mealsByCategoryStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  mealsByCategoryError: string | null;
  selectedCategory: string;
  selectedMeal: Meal | null;
  detailStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  detailError: string | null;
  filteredMeals: MealSummary[];
  filteredStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  filteredError: string | null;
  ingredientResults: MealSummary[];
  ingredientQuery: string;
  ingredientStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  ingredientError: string | null;
}

const initialState: MealsState = {
  searchResults: [],
  searchQuery: '',
  searchStatus: 'idle',
  searchError: null,

  featuredMeal: null,
  featuredStatus: 'idle',
  featuredError: null,

  topPicks: [],
  topPicksStatus: 'idle',
  topPicksError: null,

  categories: [],
  categoriesStatus: 'idle',
  categoriesError: null,

  mealsByCategory: [],
  mealsByCategoryStatus: 'idle',
  mealsByCategoryError: null,
  selectedCategory: 'Chicken',

  selectedMeal: null,
  detailStatus: 'idle',
  detailError: null,

  filteredMeals: [],
  filteredStatus: 'idle',
  filteredError: null,

  ingredientResults: [],
  ingredientQuery: '',
  ingredientStatus: 'idle',
  ingredientError: null,
};

export const searchMeals = createAsyncThunk(
  'meals/searchMeals',
  async (query: string, { rejectWithValue }) => {
    try {
      const results = await apiService.searchMealsByName(query);
      return results;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to search meals');
    }
  },
);

export const fetchRandomMeal = createAsyncThunk(
  'meals/fetchRandomMeal',
  async (_, { rejectWithValue }) => {
    try {
      const meal = await apiService.getRandomMeal();
      if (!meal) throw new Error('No meal found');
      return meal;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch meal');
    }
  },
);

export const fetchTopPicks = createAsyncThunk(
  'meals/fetchTopPicks',
  async (_, { rejectWithValue }) => {
    try {
      const results = await Promise.all([
        apiService.getRandomMeal(),
        apiService.getRandomMeal(),
        apiService.getRandomMeal(),
        apiService.getRandomMeal(),
        apiService.getRandomMeal(),
      ]);
      const seen = new Set<string>();
      const meals = results.filter((meal): meal is NonNullable<typeof meal> => {
        if (!meal) return false;
        if (seen.has(meal.idMeal)) return false;
        seen.add(meal.idMeal);
        return true;
      });
      return meals;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch top picks');
    }
  },
);

export const fetchCategories = createAsyncThunk(
  'meals/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const categories = await apiService.getCategories();
      return categories;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch categories');
    }
  },
);

export const fetchMealsByCategory = createAsyncThunk(
  'meals/fetchMealsByCategory',
  async (category: string, { rejectWithValue }) => {
    try {
      const meals = await apiService.filterByCategory(category);
      return { meals, category };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch meals');
    }
  },
);

export const fetchMealById = createAsyncThunk(
  'meals/fetchMealById',
  async (id: string, { rejectWithValue }) => {
    try {
      const meal = await apiService.getMealById(id);
      if (!meal) throw new Error('Meal not found');
      return meal;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch meal details');
    }
  },
);

export const fetchMealsByArea = createAsyncThunk(
  'meals/fetchMealsByArea',
  async (area: string, { rejectWithValue }) => {
    try {
      const meals = await apiService.filterByArea(area);
      return meals;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch meals by area');
    }
  },
);

export const searchMealsByIngredient = createAsyncThunk(
  'meals/searchMealsByIngredient',
  async (ingredient: string, { rejectWithValue }) => {
    try {
      const meals = await apiService.filterByIngredient(ingredient);
      return { meals, ingredient };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to search by ingredient');
    }
  },
);

const mealsSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearSearch: (state) => {
      state.searchResults = [];
      state.searchQuery = '';
      state.searchStatus = 'idle';
      state.searchError = null;
    },
    clearSelectedMeal: (state) => {
      state.selectedMeal = null;
      state.detailStatus = 'idle';
      state.detailError = null;
    },
    clearIngredientSearch: (state) => {
      state.ingredientResults = [];
      state.ingredientQuery = '';
      state.ingredientStatus = 'idle';
      state.ingredientError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchMeals.pending, (state) => {
        state.searchStatus = 'loading';
        state.searchError = null;
      })
      .addCase(searchMeals.fulfilled, (state, action) => {
        state.searchStatus = 'succeeded';
        state.searchResults = action.payload;
      })
      .addCase(searchMeals.rejected, (state, action) => {
        state.searchStatus = 'failed';
        state.searchError = action.payload as string;
      });
    builder
      .addCase(fetchRandomMeal.pending, (state) => {
        state.featuredStatus = 'loading';
        state.featuredError = null;
      })
      .addCase(fetchRandomMeal.fulfilled, (state, action) => {
        state.featuredStatus = 'succeeded';
        state.featuredMeal = action.payload;
      })
      .addCase(fetchRandomMeal.rejected, (state, action) => {
        state.featuredStatus = 'failed';
        state.featuredError = action.payload as string;
      });
    builder
      .addCase(fetchTopPicks.pending, (state) => {
        state.topPicksStatus = 'loading';
        state.topPicksError = null;
      })
      .addCase(fetchTopPicks.fulfilled, (state, action) => {
        state.topPicksStatus = 'succeeded';
        state.topPicks = action.payload;
      })
      .addCase(fetchTopPicks.rejected, (state, action) => {
        state.topPicksStatus = 'failed';
        state.topPicksError = action.payload as string;
      });
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = 'loading';
        state.categoriesError = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatus = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = 'failed';
        state.categoriesError = action.payload as string;
      });
    builder
      .addCase(fetchMealsByCategory.pending, (state) => {
        state.mealsByCategoryStatus = 'loading';
        state.mealsByCategoryError = null;
      })
      .addCase(fetchMealsByCategory.fulfilled, (state, action) => {
        state.mealsByCategoryStatus = 'succeeded';
        state.mealsByCategory = action.payload.meals;
        state.selectedCategory = action.payload.category;
      })
      .addCase(fetchMealsByCategory.rejected, (state, action) => {
        state.mealsByCategoryStatus = 'failed';
        state.mealsByCategoryError = action.payload as string;
      });
    builder
      .addCase(fetchMealById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchMealById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedMeal = action.payload;
      })
      .addCase(fetchMealById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload as string;
      });
    builder
      .addCase(fetchMealsByArea.pending, (state) => {
        state.filteredStatus = 'loading';
        state.filteredError = null;
      })
      .addCase(fetchMealsByArea.fulfilled, (state, action) => {
        state.filteredStatus = 'succeeded';
        state.filteredMeals = action.payload;
      })
      .addCase(fetchMealsByArea.rejected, (state, action) => {
        state.filteredStatus = 'failed';
        state.filteredError = action.payload as string;
      });
    builder
      .addCase(searchMealsByIngredient.pending, (state) => {
        state.ingredientStatus = 'loading';
        state.ingredientError = null;
      })
      .addCase(searchMealsByIngredient.fulfilled, (state, action) => {
        state.ingredientStatus = 'succeeded';
        state.ingredientResults = action.payload.meals;
        state.ingredientQuery = action.payload.ingredient;
      })
      .addCase(searchMealsByIngredient.rejected, (state, action) => {
        state.ingredientStatus = 'failed';
        state.ingredientError = action.payload as string;
      });
  },
});

export const { setSearchQuery, clearSearch, clearSelectedMeal, clearIngredientSearch } = mealsSlice.actions;
export default mealsSlice.reducer;