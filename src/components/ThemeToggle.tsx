import React, { useRef, useEffect } from 'react';
import {
  TouchableOpacity,
  Animated,
  StyleSheet,
  View,
} from 'react-native';
import { Sun, Moon } from 'lucide-react-native';
import { useAppDispatch } from '../hooks/redux';
import { useTheme } from '../hooks/useTheme';
import { toggleTheme } from '../store/slices/themeSlice';

const TOGGLE_WIDTH = 56;
const TOGGLE_HEIGHT = 30;
const KNOB_SIZE = 24;
const KNOB_TRAVEL = TOGGLE_WIDTH - KNOB_SIZE - 4;

const ThemeToggle: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isDark } = useTheme();

  const translateX = useRef(new Animated.Value(isDark ? KNOB_TRAVEL : 0)).current;
  const bgAnim = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: isDark ? KNOB_TRAVEL : 0,
        useNativeDriver: true,
        tension: 180,
        friction: 12,
      }),
      Animated.timing(bgAnim, {
        toValue: isDark ? 1 : 0,
        duration: 250,
        useNativeDriver: false,
      }),
    ]).start();
  }, [isDark]);

  const trackBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#E8E8EE', '#2D2D44'],
  });

  return (
    <TouchableOpacity
      onPress={() => dispatch(toggleTheme())}
      activeOpacity={0.9}
      accessibilityRole="switch"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      accessibilityState={{ checked: isDark }}>
      <Animated.View style={[styles.track, { backgroundColor: trackBg }]}>
        <View style={styles.iconLeft}>
          <Sun size={12} color={isDark ? '#555' : '#FF9500'} strokeWidth={2.5} />
        </View>
        <View style={styles.iconRight}>
          <Moon size={12} color={isDark ? '#A0A0FF' : '#CCC'} strokeWidth={2.5} />
        </View>
        <Animated.View
          style={[
            styles.knob,
            { transform: [{ translateX }] },
            isDark ? styles.knobDark : styles.knobLight,
          ]}>
          {isDark ? (
            <Moon size={13} color="#6B6BFF" strokeWidth={2} />
          ) : (
            <Sun size={13} color="#FF9500" strokeWidth={2} />
          )}
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  track: {
    width: TOGGLE_WIDTH,
    height: TOGGLE_HEIGHT,
    borderRadius: TOGGLE_HEIGHT / 2,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  iconLeft: {
    position: 'absolute',
    left: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconRight: {
    position: 'absolute',
    right: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  knob: {
    position: 'absolute',
    left: 3,
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  knobLight: {
    backgroundColor: '#FFFFFF',
  },
  knobDark: {
    backgroundColor: '#1E1E3A',
  },
});

export default ThemeToggle;