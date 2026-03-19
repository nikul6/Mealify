import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useTheme } from '../hooks/useTheme';
import {
  fetchRandomMeal,
  fetchTopPicks,
  fetchCategories,
  fetchMealsByCategory,
} from '../store/slices/mealsSlice';
import { RootStackParamList } from '../types';
import { SPACING } from '../constants';

import FeaturedCard from '../components/FeaturedCard';
import CategoryChip from '../components/CategoryChip';
import MealCard from '../components/MealCard';
import TopPicksCard from '../components/TopPicksCard';
import ThemeToggle from '../components/ThemeToggle';
import ErrorState from '../components/ErrorState';
import { HomeScreenSkeleton, MealCardSkeleton, TopPicksSkeleton } from '../components/SkeletonLoader';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const {
    featuredMeal,
    featuredStatus,
    categories,
    categoriesStatus,
    mealsByCategory,
    mealsByCategoryStatus,
    selectedCategory,
    topPicks,
    topPicksStatus,
  } = useAppSelector(state => state.meals);

  const { items: favorites } = useAppSelector(state => state.favorites);

  const isInitialLoading =
    featuredStatus === 'loading' && categoriesStatus === 'loading';
  const hasError =
    featuredStatus === 'failed' && categoriesStatus === 'failed';

  const loadData = useCallback(() => {
    dispatch(fetchRandomMeal());
    dispatch(fetchTopPicks());
    dispatch(fetchCategories()).then(result => {
      if (fetchCategories.fulfilled.match(result) && result.payload.length > 0) {
        dispatch(fetchMealsByCategory(result.payload[0].strCategory));
      }
    });
  }, [dispatch]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCategoryPress = (category: string) => {
    dispatch(fetchMealsByCategory(category));
  };

  const handleMealPress = (id: string, name: string) => {
    navigation.navigate('RecipeDetail', { mealId: id, mealName: name });
  };

  const isFavoriteMeal = (mealId: string) =>
    favorites.some(f => f.idMeal === mealId);

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return 'Good morning 👋';
    } else if (hour >= 12 && hour < 17) {
      return 'Good afternoon ☀️';
    } else if (hour >= 17 && hour < 21) {
      return 'Good evening 🌇';
    } else {
      return 'Good night 🌙';
    }
  };

  if (isInitialLoading) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
        <HomeScreenSkeleton />
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
        <ErrorState
          message="Failed to load recipes. Please check your connection."
          onRetry={loadData}
        />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={featuredStatus === 'loading'}
              onRefresh={loadData}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                {getGreeting()}
              </Text>
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                What's cooking{'\n'}
                <Text style={{ color: colors.primary }}>today?</Text>
              </Text>
            </View>
            <ThemeToggle />
          </View>

          {featuredMeal && (
            <View style={styles.section}>
              <FeaturedCard meal={featuredMeal} onPress={handleMealPress} />
            </View>
          )}

          <View style={styles.sectionNopad}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
                This Week's Top Picks
              </Text>
            </View>
            {topPicksStatus === 'loading' ? (
              <TopPicksSkeleton />
            ) : topPicks.length > 0 ? (
              <FlatList
                data={topPicks}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.idMeal}
                renderItem={({ item, index }) => (
                  <TopPicksCard
                    meal={item}
                    index={index}
                    onPress={handleMealPress}
                  />
                )}
                contentContainerStyle={styles.topPicksList}
              />
            ) : null}
          </View>

          {categories.length > 0 && (
            <View style={styles.sectionNopad}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary, paddingHorizontal: SPACING.md, marginBottom: SPACING.md }]}>
                Categories
              </Text>
              <FlatList
                data={categories}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.idCategory}
                renderItem={({ item }) => (
                  <CategoryChip
                    category={item}
                    isSelected={selectedCategory === item.strCategory}
                    onPress={handleCategoryPress}
                  />
                )}
                contentContainerStyle={styles.categoryList}
              />
            </View>
          )}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
                {selectedCategory}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('CategoryMeals', { category: selectedCategory })
                }>
                <Text style={[styles.seeAll, { color: colors.primary }]}>See all →</Text>
              </TouchableOpacity>
            </View>

            {mealsByCategoryStatus === 'loading' ? (
              <View style={styles.mealGrid}>
                {[1, 2, 3, 4].map(i => (
                  <MealCardSkeleton key={i} />
                ))}
              </View>
            ) : (
              <View style={styles.mealGrid}>
                {mealsByCategory.slice(0, 6).map(meal => (
                  <MealCard
                    key={meal.idMeal}
                    meal={meal}
                    onPress={handleMealPress}
                    isFavorite={isFavoriteMeal(meal.idMeal)}
                  />
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: SPACING.xxl },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
  },
  headerLeft: { flex: 1 },
  greeting: { fontSize: 14, fontWeight: '500', marginBottom: 4 },
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5, lineHeight: 36 },
  section: { marginBottom: SPACING.lg, paddingHorizontal: SPACING.md },
  sectionNopad: { marginBottom: SPACING.lg },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  seeAll: { fontSize: 14, fontWeight: '600' },
  categoryList: { paddingBottom: 4 },
  topPicksList: { paddingHorizontal: SPACING.md, paddingBottom: 4 },
  mealGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});

export default HomeScreen;