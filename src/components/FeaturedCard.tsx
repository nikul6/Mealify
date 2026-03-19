import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { ChefHat, MapPin, ArrowRight } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import LiquidGlassCard from './LiquidGlassCard';
import { BORDER_RADIUS, SPACING } from '../constants';
import { Meal } from '../types';
import { truncateText } from '../utils/helpers';

const { width } = Dimensions.get('window');

interface FeaturedCardProps {
  meal: Meal;
  onPress: (id: string, name: string) => void;
}

const FeaturedCard: React.FC<FeaturedCardProps> = ({ meal, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(meal.idMeal, meal.strMeal)}
      activeOpacity={0.92}>

      <Image source={{ uri: meal.strMealThumb }} style={styles.image} resizeMode="cover" />

      <View style={styles.badgeWrapper}>
        <LiquidGlassCard
          effect="clear"
          tintColor="rgba(255,107,53,0.7)"
          borderRadius={BORDER_RADIUS.round}
          style={styles.badge}>
          <Text style={styles.badgeText}>Recipe of the Day</Text>
        </LiquidGlassCard>
      </View>

      <LiquidGlassCard
        effect="regular"
        tintColor="rgba(10,10,18,0.45)"
        borderRadius={0}
        style={styles.glassBar}>

        <View style={styles.tagsRow}>
          {meal.strCategory && (
            <View style={[styles.tag, { backgroundColor: `${colors.primary}CC` }]}>
              <ChefHat size={10} color="#fff" strokeWidth={2} />
              <Text style={styles.tagText}>{meal.strCategory}</Text>
            </View>
          )}
          {meal.strArea && (
            <View style={[styles.tag, { backgroundColor: 'rgba(255,255,255,0.22)' }]}>
              <MapPin size={10} color="#fff" strokeWidth={2} />
              <Text style={styles.tagText}>{meal.strArea}</Text>
            </View>
          )}
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {truncateText(meal.strMeal, 32)}
          </Text>
          <TouchableOpacity
            style={[styles.ctaBtn, { backgroundColor: colors.primary }]}
            onPress={() => onPress(meal.idMeal, meal.strMeal)}
            activeOpacity={0.85}>
            <Text style={styles.ctaText}>View</Text>
            <ArrowRight size={13} color="#fff" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </LiquidGlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width - SPACING.md * 2,
    height: 230,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  badgeWrapper: { position: 'absolute', top: 14, left: 14 },
  badge: { paddingHorizontal: 12, paddingVertical: 6 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },

  glassBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
  },
  tagsRow: { flexDirection: 'row', gap: 6, marginBottom: 8 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.round,
  },
  tagText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
    flex: 1,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.round,
  },
  ctaText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});

export default FeaturedCard;