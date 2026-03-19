import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ColorScheme } from '../../constants/theme';

const THEME_STORAGE_KEY = '@mealify_theme';

interface ThemeState {
  colorScheme: ColorScheme;
  isLoaded: boolean;
}

const initialState: ThemeState = {
  colorScheme: 'light',
  isLoaded: false,
};

export const loadTheme = createAsyncThunk('theme/loadTheme', async () => {
  try {
    const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    return (saved as ColorScheme) || 'light';
  } catch {
    return 'light' as ColorScheme;
  }
});

export const setTheme = createAsyncThunk(
  'theme/setTheme',
  async (scheme: ColorScheme) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, scheme);
    } catch { }
    return scheme;
  },
);

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.colorScheme = state.colorScheme === 'light' ? 'dark' : 'light';
      AsyncStorage.setItem(THEME_STORAGE_KEY, state.colorScheme).catch(() => { });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTheme.fulfilled, (state, action: PayloadAction<ColorScheme>) => {
        state.colorScheme = action.payload;
        state.isLoaded = true;
      })
      .addCase(loadTheme.rejected, (state) => {
        state.isLoaded = true;
      })
      .addCase(setTheme.fulfilled, (state, action: PayloadAction<ColorScheme>) => {
        state.colorScheme = action.payload;
      });
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;