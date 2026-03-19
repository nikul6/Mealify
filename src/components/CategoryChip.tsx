import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS, SPACING } from '../constants';
import { Category } from '../types';

interface CategoryChipProps {
  category: Category;
  isSelected: boolean;
  onPress: (category: string) => void;
}

const CategoryChip: React.FC<CategoryChipProps> = ({ category, isSelected, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.container]}
      onPress={() => onPress(category.strCategory)}
      activeOpacity={0.75}>
      <View style={[
        styles.iconContainer,
        { backgroundColor: colors.backgroundCard, borderColor: isSelected ? colors.primary : 'transparent' },
        isSelected && { backgroundColor: `${colors.primary}20` },
      ]}>
        <Image source={{ uri: category.strCategoryThumb }} style={styles.icon} resizeMode="contain" />
      </View>
      <Text style={[styles.label, { color: isSelected ? colors.primary : colors.textSecondary }]}>
        {category.strCategory}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginRight: SPACING.sm, width: 72 },
  iconContainer: {
    width: 64, height: 64,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, marginBottom: 6,
  },
  icon: { width: 40, height: 40 },
  label: { fontSize: 11, fontWeight: '500', textAlign: 'center' },
});

export default CategoryChip;