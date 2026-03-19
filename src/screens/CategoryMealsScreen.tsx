import React, { useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ChevronLeft } from 'lucide-react-native';
import LiquidGlassCard from '../components/LiquidGlassCard';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useTheme } from '../hooks/useTheme';
import { fetchMealsByCategory } from '../store/slices/mealsSlice';
import { RootStackParamList, MealSummary } from '../types';
import { SPACING } from '../constants';

import MealCard from '../components/MealCard';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { UtensilsCrossed } from 'lucide-react-native';
import { MealCardSkeleton } from '../components/SkeletonLoader';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'CategoryMeals'>;

const CategoryMealsScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const { category } = route.params;
  const { mealsByCategory, mealsByCategoryStatus, mealsByCategoryError } =
    useAppSelector(state => state.meals);
  const { items: favorites } = useAppSelector(state => state.favorites);

  const loadMeals = useCallback(() => {
    dispatch(fetchMealsByCategory(category));
  }, [dispatch, category]);

  useEffect(() => { loadMeals(); }, [loadMeals]);

  const handleMealPress = (id: string, name: string) => {
    navigation.navigate('RecipeDetail', { mealId: id, mealName: name });
  };

  const isFavoriteMeal = (mealId: string) => favorites.some(f => f.idMeal === mealId);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.8}>
            <LiquidGlassCard
              effect="regular"
              borderRadius={20}
              style={styles.backBtn}>
              <ChevronLeft size={22} color={colors.textPrimary} strokeWidth={2.5} />
            </LiquidGlassCard>
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>Category</Text>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{category}</Text>
          </View>
        </View>

        {mealsByCategoryStatus === 'loading' ? (
          <View style={styles.skeletonGrid}>
            {[1, 2, 3, 4, 5, 6].map(i => <MealCardSkeleton key={i} />)}
          </View>
        ) : mealsByCategoryStatus === 'failed' ? (
          <ErrorState message={mealsByCategoryError || 'Failed to load meals.'} onRetry={loadMeals} />
        ) : mealsByCategory.length === 0 ? (
          <EmptyState
            icon={<UtensilsCrossed size={52} color={colors.textMuted} strokeWidth={1.5} />}
            title="No meals found"
            subtitle="Try a different category"
          />
        ) : (
          <FlatList
            data={mealsByCategory}
            keyExtractor={item => item.idMeal}
            renderItem={({ item }: { item: MealSummary }) => (
              <MealCard meal={item} onPress={handleMealPress} isFavorite={isFavoriteMeal(item.idMeal)} />
            )}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <Text style={[styles.countText, { color: colors.textMuted }]}>
                {mealsByCategory.length} meal{mealsByCategory.length !== 1 ? 's' : ''}
              </Text>
            }
          />
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
    gap: SPACING.sm,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center',
  },
  headerText: { flex: 1 },
  subtitle: { fontSize: 12, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontSize: 24, fontWeight: '800', letterSpacing: -0.3 },
  countText: { fontSize: 13, marginBottom: SPACING.md },
  listContent: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.xxl, paddingTop: SPACING.sm },
  row: { justifyContent: 'space-between' },
  skeletonGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: SPACING.md },
});

export default CategoryMealsScreen;