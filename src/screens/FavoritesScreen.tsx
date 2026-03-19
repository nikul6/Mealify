import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useTheme } from '../hooks/useTheme';
import { loadFavorites, removeFavorite } from '../store/slices/favoritesSlice';
import { RootStackParamList, MealSummary } from '../types';
import { SPACING, BORDER_RADIUS } from '../constants';

import MealCard from '../components/MealCard';
import EmptyState from '../components/EmptyState';
import { Heart } from 'lucide-react-native';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const { items: favorites } = useAppSelector(state => state.favorites);

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  const handleMealPress = (id: string, name: string) => {
    navigation.navigate('RecipeDetail', { mealId: id, mealName: name });
  };

  const handleRemoveFavorite = (meal: MealSummary) => {
    Alert.alert(
      'Remove Favorite',
      `Remove "${meal.strMeal}" from favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => dispatch(removeFavorite(meal.idMeal)) },
      ],
    );
  };

  const renderItem = ({ item }: { item: MealSummary }) => (
    <View style={styles.cardWrapper}>
      <MealCard meal={item} onPress={handleMealPress} isFavorite />
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => handleRemoveFavorite(item)}
        activeOpacity={0.8}>
        <Text style={styles.removeBtnText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Favorites</Text>
          {favorites.length > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={styles.badgeText}>{favorites.length}</Text>
            </View>
          )}
        </View>

        {favorites.length === 0 ? (
          <EmptyState
            icon={<Heart size={52} color={colors.textMuted} strokeWidth={1.5} />}
            title="No favorites yet"
            subtitle="Tap the heart icon on any recipe to save it here for quick access"
          />
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={item => item.idMeal}
            renderItem={renderItem}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <Text style={[styles.countText, { color: colors.textMuted }]}>
                {favorites.length} saved recipe{favorites.length !== 1 ? 's' : ''}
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
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: 10,
  },
  title: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  badge: {
    borderRadius: BORDER_RADIUS.round,
    minWidth: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  badgeText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  listContent: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.xxl, paddingTop: SPACING.sm },
  countText: { fontSize: 13, marginBottom: SPACING.md },
  row: { justifyContent: 'space-between' },
  cardWrapper: { position: 'relative', flex: 1 },
  removeBtn: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: 999,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  removeBtnText: { color: '#fff', fontSize: 10, fontWeight: '700' },
});

export default FavoritesScreen;