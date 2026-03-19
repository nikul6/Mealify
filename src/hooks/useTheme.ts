import { useAppSelector } from './redux';
import { LIGHT_COLORS, DARK_COLORS, ThemeColors } from '../constants/theme';

interface UseThemeReturn {
  colors: ThemeColors;
  isDark: boolean;
  colorScheme: 'light' | 'dark';
}

export const useTheme = (): UseThemeReturn => {
  const colorScheme = useAppSelector(state => state.theme.colorScheme);
  const isDark = colorScheme === 'dark';
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  return { colors, isDark, colorScheme };
};