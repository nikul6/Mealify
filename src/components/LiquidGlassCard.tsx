import React from 'react';
import { View, StyleSheet, Platform, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS } from '../constants';
import {
  LiquidGlassView,
  isLiquidGlassSupported,
} from '@callstack/liquid-glass';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  effect?: 'clear' | 'regular';
  tintColor?: string;
  borderRadius?: number;
  interactive?: boolean;
}

const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  style,
  effect = 'regular',
  tintColor,
  borderRadius = BORDER_RADIUS.xl,
  interactive = false,
}) => {
  const { colors, isDark } = useTheme();

  if (Platform.OS === 'ios' && isLiquidGlassSupported && LiquidGlassView) {
    return (
      <LiquidGlassView
        style={[{ borderRadius, overflow: 'hidden' }, style]}
        effect={effect}
        interactive={interactive}
        tintColor={tintColor}
        colorScheme={isDark ? 'dark' : 'light'}>
        {children}
      </LiquidGlassView>
    );
  }

  const fallbackBg = isDark
    ? 'rgba(30, 30, 46, 0.82)'
    : 'rgba(255, 255, 255, 0.82)';

  return (
    <View
      style={[
        styles.fallback,
        {
          borderRadius,
          backgroundColor: tintColor ?? fallbackBg,
          borderColor: colors.glassBorder,
        },
        style,
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  fallback: {
    overflow: 'hidden',
    borderWidth: 1,
  },
});

export default LiquidGlassCard;