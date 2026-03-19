import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle, StyleProp, Dimensions } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS, SPACING } from '../constants';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export const SkeletonBox: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 20,
  borderRadius = BORDER_RADIUS.sm,
  style,
}) => {
  const { colors } = useTheme();
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, { toValue: 1, duration: 850, useNativeDriver: true }),
        Animated.timing(shimmerAnim, { toValue: 0, duration: 850, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0.7] });

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: colors.skeletonBase,
          opacity,
        },
        style,
      ]}
    />
  );
};

export const TopPicksSkeleton: React.FC = () => (
  <View style={styles.topPicksRow}>
    {[1, 2, 3].map(i => (
      <SkeletonBox
        key={i}
        width={Math.round(Dimensions.get('window').width * 0.58)}
        height={200}
        borderRadius={24}
        style={{ marginRight: 8 }}
      />
    ))}
  </View>
);

export const HomeScreenSkeleton: React.FC = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <View>
        <SkeletonBox width={120} height={16} borderRadius={8} style={styles.mb8} />
        <SkeletonBox width={200} height={28} borderRadius={8} />
      </View>
      <SkeletonBox width={56} height={30} borderRadius={15} />
    </View>
    <SkeletonBox width="100%" height={220} borderRadius={24} style={styles.mb16} />
    <SkeletonBox width={110} height={20} borderRadius={8} style={styles.mb12} />
    <View style={styles.categoryRow}>
      {[1, 2, 3, 4].map(i => (
        <SkeletonBox key={i} width={64} height={64} borderRadius={16} style={styles.categoryItem} />
      ))}
    </View>
    <SkeletonBox width={110} height={20} borderRadius={8} style={styles.mb12} />
    <View style={styles.mealGrid}>
      {[1, 2, 3, 4].map(i => (
        <MealCardSkeleton key={i} />
      ))}
    </View>
  </View>
);

export const MealCardSkeleton: React.FC = () => (
  <View style={styles.mealCard}>
    <SkeletonBox width="100%" height={170} borderRadius={24} />
  </View>
);

export const DetailScreenSkeleton: React.FC = () => (
  <View style={styles.detailContainer}>
    <SkeletonBox width="100%" height={320} borderRadius={0} style={styles.mb24} />
    <View style={styles.detailContent}>
      <SkeletonBox width="70%" height={28} borderRadius={8} style={styles.mb12} />
      <View style={styles.tagRow}>
        <SkeletonBox width={80} height={28} borderRadius={14} style={styles.tag} />
        <SkeletonBox width={80} height={28} borderRadius={14} style={styles.tag} />
      </View>
      <SkeletonBox width={120} height={20} borderRadius={8} style={styles.mb12} />
      {[1, 2, 3, 4, 5].map(i => (
        <View key={i} style={styles.ingredientRow}>
          <SkeletonBox width={32} height={32} borderRadius={16} style={styles.ingredientDot} />
          <SkeletonBox width={`${50 + i * 5}%` as any} height={14} borderRadius={6} />
        </View>
      ))}
    </View>
  </View>
);

export const SearchSkeleton: React.FC = () => (
  <View>
    {[1, 2, 3, 4, 5].map(i => (
      <View key={i} style={styles.searchItem}>
        <SkeletonBox width={80} height={80} borderRadius={12} style={styles.searchThumb} />
        <View style={styles.searchInfo}>
          <SkeletonBox width="70%" height={16} borderRadius={6} style={styles.mb8} />
          <SkeletonBox width="40%" height={12} borderRadius={6} />
        </View>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.md },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  mb8: { marginBottom: 8 },
  mb12: { marginBottom: 12 },
  mb16: { marginBottom: 16 },
  mb24: { marginBottom: 24 },
  categoryRow: { flexDirection: 'row', marginBottom: 24 },
  categoryItem: { marginRight: 12 },
  topPicksRow: {
    flexDirection: 'row',
    paddingLeft: 16,
    marginBottom: 24,
  },
  mealGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  mealCard: {
    width: '48.5%',
    marginBottom: 12,
  },
  detailContainer: { flex: 1 },
  detailContent: { paddingHorizontal: 20 },
  tagRow: { flexDirection: 'row', marginBottom: 20 },
  tag: { marginRight: 8 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  ingredientDot: { marginRight: 12 },
  searchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  searchThumb: { marginRight: 12 },
  searchInfo: { flex: 1 },
});