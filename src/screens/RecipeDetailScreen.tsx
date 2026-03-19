import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Heart, ArrowLeft, Globe, ChefHat, MapPin, Tag } from 'lucide-react-native';

import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { useTheme } from '../hooks/useTheme';
import { fetchMealById, clearSelectedMeal } from '../store/slices/mealsSlice';
import { addFavorite, removeFavorite } from '../store/slices/favoritesSlice';
import { RootStackParamList } from '../types';
import { SPACING, BORDER_RADIUS } from '../constants';
import { extractIngredients, formatInstructions, getYoutubeVideoId } from '../utils/helpers';
import LiquidGlassCard from '../components/LiquidGlassCard';
import YoutubePlayer from '../components/YoutubePlayer';
import ServingCalculator from '../components/ServingCalculator';
import ErrorState from '../components/ErrorState';
import { DetailScreenSkeleton } from '../components/SkeletonLoader';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IMAGE_HEIGHT = Math.min(SCREEN_HEIGHT * 0.46, 380);

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'RecipeDetail'>;

const RecipeDetailScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const { mealId } = route.params;
  const { selectedMeal, detailStatus, detailError } = useAppSelector(s => s.meals);
  const { items: favorites } = useAppSelector(s => s.favorites);
  const isFavorite = favorites.some(f => f.idMeal === mealId);

  const loadMeal = useCallback(() => {
    dispatch(fetchMealById(mealId));
  }, [dispatch, mealId]);

  useEffect(() => {
    loadMeal();
    return () => { dispatch(clearSelectedMeal()); };
  }, [loadMeal]);

  const handleFavoriteToggle = () => {
    if (!selectedMeal) return;
    if (isFavorite) {
      dispatch(removeFavorite(mealId));
    } else {
      dispatch(addFavorite({
        idMeal: selectedMeal.idMeal,
        strMeal: selectedMeal.strMeal,
        strMealThumb: selectedMeal.strMealThumb,
      }));
    }
  };

  if (detailStatus === 'loading' || detailStatus === 'idle') {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
        <SafeAreaView style={styles.floatingButtons} edges={['top']}>
          <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.8}>
            <LiquidGlassCard effect="regular" tintColor="rgba(0,0,0,0.3)" borderRadius={24} style={styles.glassBtn}>
              <ArrowLeft size={20} color="#fff" strokeWidth={2.5} />
            </LiquidGlassCard>
          </TouchableOpacity>
        </SafeAreaView>
        <DetailScreenSkeleton />
      </View>
    );
  }

  if (detailStatus === 'failed' || !selectedMeal) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={colors.statusBar} backgroundColor={colors.background} />
        <SafeAreaView edges={['top']}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.textBackBtn}>
            <ArrowLeft size={20} color={colors.primary} strokeWidth={2.5} />
            <Text style={[styles.textBackLabel, { color: colors.primary }]}>Back</Text>
          </TouchableOpacity>
        </SafeAreaView>
        <ErrorState message={detailError || 'Failed to load recipe.'} onRetry={loadMeal} />
      </View>
    );
  }

  const ingredients = extractIngredients(selectedMeal);
  const steps = formatInstructions(selectedMeal.strInstructions);
  const videoId = getYoutubeVideoId(selectedMeal.strYoutube || '');
  const tags = selectedMeal.strTags
    ? selectedMeal.strTags.split(',').map(t => t.trim()).filter(Boolean)
    : [];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <SafeAreaView style={styles.floatingButtons} edges={['top']} pointerEvents="box-none">
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <LiquidGlassCard
            effect="regular"
            tintColor="rgba(0,0,0,0.28)"
            borderRadius={24}
            style={styles.glassBtn}>
            <ArrowLeft size={20} color="#fff" strokeWidth={2.5} />
          </LiquidGlassCard>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleFavoriteToggle} activeOpacity={0.8}>
          <LiquidGlassCard
            effect="regular"
            tintColor={isFavorite ? 'rgba(255,68,88,0.55)' : 'rgba(0,0,0,0.28)'}
            borderRadius={24}
            style={styles.glassBtn}>
            <Heart size={18} color="#fff" fill={isFavorite ? '#fff' : 'transparent'} strokeWidth={2} />
          </LiquidGlassCard>
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} bounces>
        <Image
          source={{ uri: selectedMeal.strMealThumb }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={[styles.contentCard, { backgroundColor: colors.background }]}>
          <View style={[styles.dragHandle, { backgroundColor: colors.textMuted }]} />
          <Text style={[styles.mealTitle, { color: colors.textPrimary }]}>
            {selectedMeal.strMeal}
          </Text>
          <View style={styles.pillsRow}>
            {selectedMeal.strCategory && (
              <View style={[styles.pill, { backgroundColor: `${colors.primary}18`, borderColor: `${colors.primary}35` }]}>
                <ChefHat size={12} color={colors.primary} strokeWidth={2} />
                <Text style={[styles.pillText, { color: colors.primary }]}>{selectedMeal.strCategory}</Text>
              </View>
            )}
            {selectedMeal.strArea && (
              <View style={[styles.pill, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
                <MapPin size={12} color={colors.textSecondary} strokeWidth={2} />
                <Text style={[styles.pillText, { color: colors.textSecondary }]}>{selectedMeal.strArea}</Text>
              </View>
            )}
            {tags.map(tag => (
              <View key={tag} style={[styles.pill, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
                <Tag size={11} color={colors.textMuted} strokeWidth={2} />
                <Text style={[styles.pillText, { color: colors.textMuted }]}>{tag}</Text>
              </View>
            ))}
          </View>
          <View style={[styles.statsStrip, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>{ingredients.length}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Ingredients</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>{steps.length}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Steps</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.textPrimary }]} numberOfLines={1}>
                {selectedMeal.strArea || '—'}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Cuisine</Text>
            </View>
          </View>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
              Ingredients{'  '}
              <Text style={[styles.sectionCount, { color: colors.textMuted }]}>{ingredients.length} items</Text>
            </Text>
            <ServingCalculator ingredients={ingredients} defaultServings={4} />
          </View>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Instructions</Text>
            {steps.map((step, idx) => (
              <View
                key={idx}
                style={[styles.stepCard, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}>
                <View style={[styles.stepBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.stepBadgeText}>{idx + 1}</Text>
                </View>
                <Text style={[styles.stepText, { color: colors.textSecondary }]}>{step}</Text>
              </View>
            ))}
          </View>
          {(videoId || selectedMeal.strSource) && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Watch & Learn</Text>
              {videoId && (
                <View style={styles.playerWrapper}>
                  <YoutubePlayer
                    videoId={videoId}
                    youtubeUrl={selectedMeal.strYoutube!}
                  />
                </View>
              )}

              {selectedMeal.strSource && (
                <TouchableOpacity
                  style={[styles.sourceBtn, { backgroundColor: colors.backgroundCard, borderColor: colors.glassBorder }]}
                  onPress={() => Linking.openURL(selectedMeal.strSource!).catch(() => Alert.alert('Error', 'Could not open link'))}
                  activeOpacity={0.85}>
                  <Globe size={18} color={colors.textSecondary} strokeWidth={2} />
                  <Text style={[styles.sourceBtnText, { color: colors.textSecondary }]}>Original Recipe</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          <View style={{ height: SPACING.xxl * 2 }} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  floatingButtons: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  glassBtn: {
    width: 46,
    height: 46,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  textBackLabel: { fontSize: 16, fontWeight: '600' },
  heroImage: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
  contentCard: {
    marginTop: -28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: SPACING.md,
    opacity: 0.35,
  },
  mealTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    lineHeight: 32,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    gap: 8,
    marginBottom: SPACING.lg,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.round,
    borderWidth: 1,
  },
  pillText: { fontSize: 12, fontWeight: '600' },
  statsStrip: {
    flexDirection: 'row',
    marginHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.lg,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statValue: { fontSize: 18, fontWeight: '800', letterSpacing: -0.3 },
  statLabel: { fontSize: 11, fontWeight: '500' },
  statDivider: { width: 1, marginVertical: 4 },
  section: { paddingHorizontal: SPACING.md, marginBottom: SPACING.lg },
  sectionTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.3, marginBottom: SPACING.md },
  sectionCount: { fontSize: 14, fontWeight: '500' },
  ingredientCard: {
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 13,
    borderBottomWidth: 1,
    gap: 12,
  },
  ingredientRowLast: { borderBottomWidth: 0 },
  ingredientIndex: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  ingredientIndexText: { fontSize: 12, fontWeight: '700' },
  ingredientName: { flex: 1, fontSize: 15, fontWeight: '500' },
  measurePill: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: BORDER_RADIUS.round, borderWidth: 1,
  },
  measureText: { fontSize: 12, fontWeight: '700' },
  stepCard: {
    flexDirection: 'row',
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    padding: SPACING.md,
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  stepBadge: {
    width: 30, height: 30, borderRadius: 15,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  stepBadgeText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  stepText: { flex: 1, fontSize: 14, lineHeight: 22 },
  playerWrapper: { marginBottom: 12 },
  sourceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    gap: SPACING.sm,
    borderWidth: 1,
  },
  sourceBtnText: { fontSize: 15, fontWeight: '600', flex: 1 },
});

export default RecipeDetailScreen;