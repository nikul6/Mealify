import React from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Text } from 'react-native';
import { Heart } from 'lucide-react-native';
import LiquidGlassCard from './LiquidGlassCard';
import { BORDER_RADIUS, SPACING } from '../constants';
import { MealSummary } from '../types';

const { width } = Dimensions.get('window');
const GRID_PADDING = SPACING.md * 2;
const GRID_GAP = 12;
const CARD_WIDTH = (width - GRID_PADDING - GRID_GAP) / 2;

interface MealCardProps {
  meal: MealSummary;
  onPress: (id: string, name: string) => void;
  isFavorite?: boolean;
}

const MealCard: React.FC<MealCardProps> = ({ meal, onPress, isFavorite }) => {

  return (
    <View style={[styles.cardWrapper]}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => onPress(meal.idMeal, meal.strMeal)}
        activeOpacity={0.88}>
        <Image source={{ uri: meal.strMealThumb }} style={styles.image} resizeMode="cover" />
        {isFavorite && (
          <LiquidGlassCard
            effect="clear"
            tintColor="rgba(255,68,88,0.7)"
            borderRadius={999}
            style={styles.favBadge}>
            <Heart size={12} color="#fff" fill="#fff" strokeWidth={0} />
          </LiquidGlassCard>
        )}
        <LiquidGlassCard
          effect="regular"
          tintColor="rgba(10,10,18,0.42)"
          borderRadius={0}
          style={styles.glassBar}>
          <Text style={styles.name} numberOfLines={2}>
            {meal.strMeal}
          </Text>
        </LiquidGlassCard>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    width: CARD_WIDTH,
    marginBottom: GRID_GAP,
  },
  card: {
    width: '100%',
    height: 170,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  favBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  name: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
});

export default MealCard;