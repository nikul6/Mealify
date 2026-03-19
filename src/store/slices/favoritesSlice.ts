import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { MealSummary } from '../../types';
import { storageService } from '../../utils/storage';

interface FavoritesState {
  items: MealSummary[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: FavoritesState = {
  items: [],
  status: 'idle',
  error: null,
};

export const loadFavorites = createAsyncThunk(
  'favorites/loadFavorites',
  async (_, { rejectWithValue }) => {
    try {
      const favorites = await storageService.getFavorites();
      return favorites;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to load favorites');
    }
  },
);

export const addFavorite = createAsyncThunk(
  'favorites/addFavorite',
  async (meal: MealSummary, { rejectWithValue }) => {
    try {
      await storageService.saveFavorite(meal);
      return meal;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to save favorite');
    }
  },
);

export const removeFavorite = createAsyncThunk(
  'favorites/removeFavorite',
  async (mealId: string, { rejectWithValue }) => {
    try {
      await storageService.removeFavorite(mealId);
      return mealId;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to remove favorite');
    }
  },
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadFavorites.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
    builder
      .addCase(addFavorite.fulfilled, (state, action: PayloadAction<MealSummary>) => {
        const exists = state.items.some(item => item.idMeal === action.payload.idMeal);
        if (!exists) {
          state.items.push(action.payload);
        }
      });
    builder
      .addCase(removeFavorite.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter(item => item.idMeal !== action.payload);
      });
  },
});

export default favoritesSlice.reducer;
