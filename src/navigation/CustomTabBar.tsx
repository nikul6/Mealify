import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Home, Search, Heart } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS } from '../constants';

const TAB_CONFIG: Record<
  string,
  { label: string; Icon: React.FC<{ size: number; color: string; strokeWidth: number }> }
> = {
  Home: {
    label: 'Home',
    Icon: ({ size, color, strokeWidth }) => (
      <Home size={size} color={color} strokeWidth={strokeWidth} />
    ),
  },
  Search: {
    label: 'Search',
    Icon: ({ size, color, strokeWidth }) => (
      <Search size={size} color={color} strokeWidth={strokeWidth} />
    ),
  },
  Favorites: {
    label: 'Saved',
    Icon: ({ size, color, strokeWidth }) => (
      <Heart size={size} color={color} strokeWidth={strokeWidth} />
    ),
  },
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const scaleAnims = useRef(
    state.routes.map(() => new Animated.Value(1)),
  ).current;

  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 16 : 12);
  const tabBarHeight = 58 + bottomPadding;

  const handlePress = (
    route: (typeof state.routes)[0],
    index: number,
    isFocused: boolean,
  ) => {
    Animated.sequence([
      Animated.timing(scaleAnims[index], {
        toValue: 0.85,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnims[index], {
        toValue: 1,
        useNativeDriver: true,
        tension: 200,
        friction: 8,
      }),
    ]).start();

    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          height: tabBarHeight,
          paddingBottom: bottomPadding,
          backgroundColor: colors.backgroundSecondary,
          borderTopColor: colors.glassBorder,
          shadowColor: colors.shadowColor,
        },
      ]}>
      <View style={[styles.topBorder, { backgroundColor: colors.glassBorder }]} />

      <View style={styles.tabRow}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG[route.name];
          if (!config) return null;

          const { label, Icon } = config;
          const iconColor = isFocused ? colors.primary : colors.textMuted;
          const strokeWidth = isFocused ? 2.2 : 1.6;

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tabItem}
              onPress={() => handlePress(route, index, isFocused)}
              activeOpacity={1}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={isFocused ? { selected: true } : {}}>
              <Animated.View
                style={[
                  styles.tabInner,
                  isFocused && { backgroundColor: `${colors.primary}14` },
                  { transform: [{ scale: scaleAnims[index] }] },
                ]}>
                <View style={styles.indicatorTrack}>
                  {isFocused && (
                    <View style={[styles.indicator, { backgroundColor: colors.primary }]} />
                  )}
                </View>

                <Icon size={22} color={iconColor} strokeWidth={strokeWidth} />

                <Text
                  style={[
                    styles.label,
                    { color: isFocused ? colors.primary : colors.textMuted },
                    isFocused && styles.labelFocused,
                  ]}>
                  {label}
                </Text>
              </Animated.View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 0,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 20,
  },
  topBorder: { height: 1 },
  tabRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 6,
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.lg,
    gap: 3,
  },
  indicatorTrack: {
    width: 64,
    height: 3,
    position: 'absolute',
    top: -6,
    alignItems: 'center',
  },
  indicator: {
    width: 28,
    height: 3,
    borderRadius: 2,
  },
  label: { fontSize: 10, fontWeight: '500', letterSpacing: 0.2 },
  labelFocused: { fontWeight: '700' },
});

export default CustomTabBar;