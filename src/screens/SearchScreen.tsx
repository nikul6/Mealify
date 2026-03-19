import React, { useCallback, useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { UtensilsCrossed, Type, Search, SearchX, SlidersHorizontal } from 'lucide-react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useTheme } from '../hooks/useTheme';
import {
  searchMeals,
  clearSearch,
  setSearchQuery,
  searchMealsByIngredient,
  clearIngredientSearch,
  fetchMealsByCategory,
  fetchMealsByArea,
} from '../store/slices/mealsSlice';
import { RootStackParamList, MealSummary } from '../types';
import { SPACING, BORDER_RADIUS } from '../constants';
import { debounce } from '../utils/helpers';
import SearchBar from '../components/SearchBar';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { SearchSkeleton } from '../components/SkeletonLoader';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type SearchMode = 'name' | 'ingredient' | 'filter';

const AREAS = [
  'American', 'British', 'Canadian', 'Chinese', 'Croatian', 'Dutch',
  'Egyptian', 'Filipino', 'French', 'Greek', 'Indian', 'Irish',
];

const CATEGORIES = [
  'Beef', 'Breakfast', 'Chicken', 'Dessert', 'Goat', 'Lamb',
  'Miscellaneous', 'Pasta', 'Pork', 'Seafood', 'Side', 'Starter',
];

const POPULAR_NAMES = ['Chicken', 'Pasta', 'Pizza', 'Burger', 'Curry', 'Soup', 'Steak', 'Tacos'];
const POPULAR_INGREDIENTS = ['Garlic', 'Chicken Breast', 'Tomato', 'Onion', 'Egg', 'Cheese', 'Salmon', 'Rice'];

interface FilterChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

const FilterChip: React.FC<FilterChipProps> = ({ label, active, onPress }) => {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.filterChip,
        {
          backgroundColor: active ? colors.primary : colors.backgroundCard,
          borderColor: active ? colors.primary : colors.glassBorder,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.75}>
      <Text style={[styles.filterChipText, { color: active ? '#fff' : colors.textSecondary }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const SearchScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const [mode, setMode] = useState<SearchMode>('name');
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const {
    searchResults, searchStatus, searchError,
    ingredientResults, ingredientStatus, ingredientError,
    mealsByCategory, mealsByCategoryStatus,
    filteredMeals, filteredStatus, filteredError,
  } = useAppSelector(s => s.meals);

  useEffect(() => {
    if (mode !== 'filter') return;
    if (selectedCategory) {
      dispatch(fetchMealsByCategory(selectedCategory));
    } else if (selectedArea) {
      dispatch(fetchMealsByArea(selectedArea));
    }
  }, [selectedArea, selectedCategory, mode]);

  const debouncedNameSearch = useCallback(
    debounce((q: string) => {
      if (q.trim().length >= 2) dispatch(searchMeals(q.trim()));
    }, 400),
    [dispatch],
  );

  const handleTextChange = (text: string) => {
    setQuery(text);
    if (text.trim().length === 0) {
      dispatch(clearSearch());
      dispatch(clearIngredientSearch());
    } else if (mode === 'name') {
      dispatch(setSearchQuery(text));
      debouncedNameSearch(text);
    }
  };

  const handleIngredientSubmit = () => {
    if (query.trim().length >= 2) dispatch(searchMealsByIngredient(query.trim()));
  };

  const handleClear = () => {
    setQuery('');
    dispatch(clearSearch());
    dispatch(clearIngredientSearch());
  };

  const handleModeSwitch = (newMode: SearchMode) => {
    setMode(newMode);
    setQuery('');
    setSelectedArea(null);
    setSelectedCategory(null);
    dispatch(clearSearch());
    dispatch(clearIngredientSearch());
  };

  const handleAreaPress = (area: string) => {
    const next = selectedArea === area ? null : area;
    setSelectedArea(next);
    setSelectedCategory(null);
    if (next) dispatch(fetchMealsByArea(next));
  };

  const handleCategoryFilterPress = (cat: string) => {
    const next = selectedCategory === cat ? null : cat;
    setSelectedCategory(next);
    setSelectedArea(null);
    if (next) dispatch(fetchMealsByCategory(next));
  };

  const handleQuickChip = (term: string) => {
    setQuery(term);
    if (mode === 'name') {
      dispatch(setSearchQuery(term));
      dispatch(searchMeals(term));
    } else {
      dispatch(searchMealsByIngredient(term));
    }
  };

  const handleMealPress = (id: string, name: string) =>
    navigation.navigate('RecipeDetail', { mealId: id, mealName: name });

  const nameLoading = searchStatus === 'loading';
  const nameError = searchStatus === 'failed';
  const ingredientLoading = ingredientStatus === 'loading';
  const ingredientError2 = ingredientStatus === 'failed';

  const filterResults = selectedCategory ? mealsByCategory : filteredMeals;
  const filterLoading = selectedCategory
    ? mealsByCategoryStatus === 'loading'
    : filteredStatus === 'loading';
  const filterError = selectedCategory
    ? mealsByCategoryStatus === 'failed'
    : filteredStatus === 'failed';

  const activeFilter = selectedCategory || selectedArea;

  const renderMealItem = ({ item }: { item: MealSummary }) => (
    <TouchableOpacity
      style={[styles.mealItem, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}
      onPress={() => handleMealPress(item.idMeal, item.strMeal)}
      activeOpacity={0.8}>
      <Image source={{ uri: item.strMealThumb }} style={styles.mealThumb} />
      <View style={styles.mealInfo}>
        <Text style={[styles.mealName, { color: colors.textPrimary }]} numberOfLines={2}>
          {item.strMeal}
        </Text>
        <Text style={[styles.mealTap, { color: colors.primary }]}>Tap to view recipe →</Text>
      </View>
      <Text style={[styles.arrow, { color: colors.textMuted }]}>›</Text>
    </TouchableOpacity>
  );

  const renderNameContent = () => {
    if (!query.trim()) {
      return (
        <View style={styles.emptyContainer}>
          <View style={styles.chips}>
            {POPULAR_NAMES.map(term => (
              <TouchableOpacity
                key={term}
                style={[styles.chip, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}
                onPress={() => handleQuickChip(term)}
                activeOpacity={0.75}>
                <Text style={[styles.chipText, { color: colors.textSecondary }]}>{term}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <EmptyState
            icon={<Search size={52} color={colors.textMuted} strokeWidth={1.5} />}
            title="Search Recipes"
            subtitle="Type a meal name to find recipes"
          />
        </View>
      );
    }
    if (nameLoading) return <SearchSkeleton />;
    if (nameError) return <ErrorState message={searchError || 'Search failed.'} onRetry={() => dispatch(searchMeals(query))} />;
    if (searchStatus === 'succeeded' && searchResults.length === 0) {
      return <EmptyState icon={<SearchX size={52} color={colors.textMuted} strokeWidth={1.5} />} title="No recipes found" subtitle={`No meals match "${query}"`} />;
    }
    return (
      <FlatList
        data={searchResults}
        keyExtractor={item => item.idMeal}
        renderItem={renderMealItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={[styles.resultCount, { color: colors.textMuted }]}>{searchResults.length} result{searchResults.length !== 1 ? 's' : ''}</Text>}
      />
    );
  };

  const renderIngredientContent = () => {
    if (!query.trim()) {
      return (
        <View style={styles.emptyContainer}>
          <View style={styles.chips}>
            {POPULAR_INGREDIENTS.map(term => (
              <TouchableOpacity
                key={term}
                style={[styles.chip, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}
                onPress={() => handleQuickChip(term)}
                activeOpacity={0.75}>
                <Text style={[styles.chipText, { color: colors.textSecondary }]}>{term}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <EmptyState
            icon={<UtensilsCrossed size={52} color={colors.textMuted} strokeWidth={1.5} />}
            title="Search by Ingredient"
            subtitle="Type an ingredient you have and find matching recipes"
          />
        </View>
      );
    }
    if (ingredientLoading) return <SearchSkeleton />;
    if (ingredientError2) return <ErrorState message={ingredientError || 'Search failed.'} onRetry={() => dispatch(searchMealsByIngredient(query))} />;
    if (ingredientStatus === 'succeeded' && ingredientResults.length === 0) {
      return <EmptyState icon={<SearchX size={52} color={colors.textMuted} strokeWidth={1.5} />} title="No recipes found" subtitle={`No recipes found with "${query}"`} />;
    }
    return (
      <FlatList
        data={ingredientResults}
        keyExtractor={item => item.idMeal}
        renderItem={renderMealItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Text style={[styles.resultCount, { color: colors.textMuted }]}>{ingredientResults.length} results with "{query}"</Text>}
      />
    );
  };

  const renderFilterContent = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Area filter */}
      <View style={styles.filterSection}>
        <Text style={[styles.filterSectionTitle, { color: colors.textPrimary }]}>
          🌍  By Cuisine / Area
        </Text>
        <View style={styles.filterChips}>
          {AREAS.map(area => (
            <FilterChip
              key={area}
              label={area}
              active={selectedArea === area}
              onPress={() => handleAreaPress(area)}
            />
          ))}
        </View>
      </View>

      <View style={styles.filterSection}>
        <Text style={[styles.filterSectionTitle, { color: colors.textPrimary }]}>
          🍽️  By Category
        </Text>
        <View style={styles.filterChips}>
          {CATEGORIES.map(cat => (
            <FilterChip
              key={cat}
              label={cat}
              active={selectedCategory === cat}
              onPress={() => handleCategoryFilterPress(cat)}
            />
          ))}
        </View>
      </View>

      {activeFilter && (
        <View style={styles.filterResults}>
          <View style={styles.activeFilterRow}>
            <Text style={[styles.resultCount, { color: colors.textMuted }]}>
              Showing: <Text style={{ color: colors.primary, fontWeight: '700' }}>{activeFilter}</Text>
            </Text>
            <TouchableOpacity
              onPress={() => { setSelectedArea(null); setSelectedCategory(null); }}
              style={[styles.clearFilterBtn, { borderColor: colors.glassBorder }]}>
              <Text style={[styles.clearFilterText, { color: colors.textMuted }]}>✕ Clear</Text>
            </TouchableOpacity>
          </View>

          {filterLoading ? (
            <SearchSkeleton />
          ) : filterError ? (
            <ErrorState message="Failed to load meals." onRetry={() => activeFilter && (selectedCategory ? dispatch(fetchMealsByCategory(selectedCategory)) : dispatch(fetchMealsByArea(selectedArea!)))} />
          ) : filterResults.length === 0 ? (
            <EmptyState icon={<SearchX size={52} color={colors.textMuted} strokeWidth={1.5} />} title="No meals found" />
          ) : (
            filterResults.map(item => (
              <TouchableOpacity
                key={item.idMeal}
                style={[styles.mealItem, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}
                onPress={() => handleMealPress(item.idMeal, item.strMeal)}
                activeOpacity={0.8}>
                <Image source={{ uri: item.strMealThumb }} style={styles.mealThumb} />
                <View style={styles.mealInfo}>
                  <Text style={[styles.mealName, { color: colors.textPrimary }]} numberOfLines={2}>{item.strMeal}</Text>
                  <Text style={[styles.mealTap, { color: colors.primary }]}>Tap to view recipe →</Text>
                </View>
                <Text style={[styles.arrow, { color: colors.textMuted }]}>›</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      )}

      {!activeFilter && (
        <EmptyState
          icon={<SlidersHorizontal size={52} color={colors.textMuted} strokeWidth={1.5} />}
          title="Filter Recipes"
          subtitle="Select a cuisine area or category above to browse matching recipes"
        />
      )}

      <View style={{ height: SPACING.xxl * 2 }} />
    </ScrollView>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Search</Text>

          {/* 3-mode toggle */}
          <View style={[styles.modeToggle, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
            <TouchableOpacity
              style={[styles.modeBtn, mode === 'name' && { backgroundColor: colors.primary }]}
              onPress={() => handleModeSwitch('name')}
              activeOpacity={0.8}>
              <Type size={13} color={mode === 'name' ? '#fff' : colors.textMuted} strokeWidth={2} />
              <Text style={[styles.modeBtnText, { color: mode === 'name' ? '#fff' : colors.textMuted }]}>Name</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modeBtn, mode === 'ingredient' && { backgroundColor: colors.primary }]}
              onPress={() => handleModeSwitch('ingredient')}
              activeOpacity={0.8}>
              <UtensilsCrossed size={13} color={mode === 'ingredient' ? '#fff' : colors.textMuted} strokeWidth={2} />
              <Text style={[styles.modeBtnText, { color: mode === 'ingredient' ? '#fff' : colors.textMuted }]}>Ingredient</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modeBtn, mode === 'filter' && { backgroundColor: colors.primary }]}
              onPress={() => handleModeSwitch('filter')}
              activeOpacity={0.8}>
              <SlidersHorizontal size={13} color={mode === 'filter' ? '#fff' : colors.textMuted} strokeWidth={2} />
              <Text style={[styles.modeBtnText, { color: mode === 'filter' ? '#fff' : colors.textMuted }]}>Filter</Text>
            </TouchableOpacity>
          </View>

          {mode !== 'filter' && (
            <SearchBar
              value={query}
              onChangeText={handleTextChange}
              onSubmit={mode === 'ingredient' ? handleIngredientSubmit : undefined}
              onClear={handleClear}
              placeholder={mode === 'name' ? 'Search recipes by name…' : 'Enter an ingredient…'}
            />
          )}
          {mode === 'ingredient' && (
            <Text style={[styles.hint, { color: colors.textMuted }]}>
              💡 Tap Enter or a chip to search
            </Text>
          )}
        </View>

        <View style={styles.content}>
          {mode === 'name' && renderNameContent()}
          {mode === 'ingredient' && renderIngredientContent()}
          {mode === 'filter' && renderFilterContent()}
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  modeToggle: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.round,
    borderWidth: 1,
    padding: 3,
    alignSelf: 'flex-start',
    gap: 2,
  },
  modeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BORDER_RADIUS.round,
  },
  modeBtnText: { fontSize: 12, fontWeight: '600' },
  hint: { fontSize: 12, marginTop: -4 },
  content: { flex: 1 },
  emptyContainer: { paddingHorizontal: SPACING.md, paddingTop: SPACING.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: SPACING.lg },
  chip: { borderRadius: BORDER_RADIUS.round, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1 },
  chipText: { fontSize: 13, fontWeight: '500' },
  listContent: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.xxl, paddingTop: SPACING.sm },
  resultCount: { fontSize: 13, marginBottom: SPACING.sm },

  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
    borderWidth: 1,
  },
  mealThumb: { width: 80, height: 80 },
  mealInfo: { flex: 1, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
  mealName: { fontSize: 15, fontWeight: '600', marginBottom: 4, lineHeight: 20 },
  mealTap: { fontSize: 12, fontWeight: '500' },
  arrow: { fontSize: 22, paddingRight: SPACING.md },
  filterSection: { paddingHorizontal: SPACING.md, marginBottom: SPACING.lg },
  filterSectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: SPACING.sm },
  filterChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: BORDER_RADIUS.round, borderWidth: 1,
  },
  filterChipText: { fontSize: 13, fontWeight: '500' },
  filterResults: { paddingHorizontal: SPACING.md },
  activeFilterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.md },
  clearFilterBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: BORDER_RADIUS.round, borderWidth: 1 },
  clearFilterText: { fontSize: 12, fontWeight: '500' },
});

export default SearchScreen;