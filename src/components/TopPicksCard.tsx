import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { ChefHat, MapPin } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import LiquidGlassCard from './LiquidGlassCard';
import { BORDER_RADIUS, SPACING } from '../constants';
import { Meal } from '../types';
import { truncateText } from '../utils/helpers';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.58;
const CARD_HEIGHT = 200;

const MEDAL = ['🥇', '🥈', '🥉', '🏅', '🏅'];

interface TopPicksCardProps {
  meal: Meal;
  index: number;
  onPress: (id: string, name: string) => void;
}

const TopPicksCard: React.FC<TopPicksCardProps> = ({ meal, index, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(meal.idMeal, meal.strMeal)}
      activeOpacity={0.88}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} resizeMode="cover" />
      <LiquidGlassCard
        effect="clear"
        tintColor="rgba(10,10,18,0.45)"
        borderRadius={BORDER_RADIUS.round}
        style={styles.rankBadge}>
        <Text style={styles.rankEmoji}>{MEDAL[index] ?? '🏅'}</Text>
        <Text style={styles.rankText}>#{index + 1}</Text>
      </LiquidGlassCard>
      <LiquidGlassCard
        effect="regular"
        tintColor="rgba(10,10,18,0.40)"
        borderRadius={0}
        style={styles.glassBar}>
        <View style={styles.pills}>
          {meal.strCategory && (
            <View style={[styles.pill, { backgroundColor: `${colors.primary}CC` }]}>
              <ChefHat size={9} color="#fff" strokeWidth={2} />
              <Text style={styles.pillText}>{meal.strCategory}</Text>
            </View>
          )}
          {meal.strArea && (
            <View style={[styles.pill, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <MapPin size={9} color="#fff" strokeWidth={2} />
              <Text style={styles.pillText}>{meal.strArea}</Text>
            </View>
          )}
        </View>
        <Text style={styles.name} numberOfLines={2}>
          {truncateText(meal.strMeal, 34)}
        </Text>
      </LiquidGlassCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    marginRight: SPACING.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  rankBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  rankEmoji: { fontSize: 12 },
  rankText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  glassBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 10,
  },
  pills: { flexDirection: 'row', gap: 4, marginBottom: 5, flexWrap: 'wrap' },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.round,
  },
  pillText: { color: '#fff', fontSize: 10, fontWeight: '600' },
  name: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 17,
  },
});

export default TopPicksCard;