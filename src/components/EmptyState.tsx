import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { UtensilsCrossed } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import { SPACING } from '../constants';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, subtitle }) => {
  const { colors } = useTheme();

  const defaultIcon = (
    <UtensilsCrossed size={52} color={colors.textMuted} strokeWidth={1.5} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>{icon ?? defaultIcon}</View>
      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
    minHeight: 300,
  },
  iconWrap: { marginBottom: SPACING.md },
  title: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: SPACING.sm },
  subtitle: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});

export default EmptyState;