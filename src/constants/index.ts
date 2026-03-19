export const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const ENDPOINTS = {
  SEARCH_BY_NAME: `${API_BASE_URL}/search.php?s=`,
  SEARCH_BY_FIRST_LETTER: `${API_BASE_URL}/search.php?f=`,
  LOOKUP_BY_ID: `${API_BASE_URL}/lookup.php?i=`,
  RANDOM_MEAL: `${API_BASE_URL}/random.php`,
  CATEGORIES: `${API_BASE_URL}/categories.php`,
  AREAS: `${API_BASE_URL}/list.php?a=list`,
  FILTER_BY_CATEGORY: `${API_BASE_URL}/filter.php?c=`,
  FILTER_BY_AREA: `${API_BASE_URL}/filter.php?a=`,
  FILTER_BY_INGREDIENT: `${API_BASE_URL}/filter.php?i=`,
  LATEST_MEALS: `${API_BASE_URL}/latest.php`,
};

export const COLORS = {
  primary: '#FF6B35',
  primaryLight: '#FF8C5A',
  primaryDark: '#E54E18',
  secondary: '#2D3250',
  secondaryLight: '#424769',
  accent: '#F7C59F',
  accentGreen: '#4CAF50',
  background: '#0F0F14',
  backgroundSecondary: '#1A1A24',
  backgroundCard: '#1E1E2E',
  backgroundCardLight: '#252535',
  glassBg: 'rgba(255, 255, 255, 0.06)',
  glassBorder: 'rgba(255, 255, 255, 0.12)',
  glassShine: 'rgba(255, 255, 255, 0.05)',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B0',
  textMuted: '#6B6B80',
  textOnPrimary: '#FFFFFF',
  success: '#4CAF50',
  error: '#FF5252',
  warning: '#FFB300',
  info: '#2196F3',
  divider: 'rgba(255, 255, 255, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.6)',
  skeletonBase: '#1E1E2E',
  skeletonHighlight: '#2A2A3E',
  favorite: '#FF4458',
  favoriteInactive: 'rgba(255, 255, 255, 0.3)',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  round: 999,
};

export const STORAGE_KEYS = {
  FAVORITES: '@mealify_favorites',
};

export const SHADOW = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  primaryGlow: {
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
};

export * from './theme';