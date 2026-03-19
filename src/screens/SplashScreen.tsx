import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

const { width } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { colors, isDark } = useTheme();

  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <View style={[styles.blob1, { backgroundColor: `${colors.primary}22` }]} />
      <View style={[styles.blob2, { backgroundColor: `${colors.primary}14` }]} />

      <View style={styles.logoContainer}>
        <View style={[styles.iconCircle, { backgroundColor: colors.primary }]}>
          <Text style={styles.iconEmoji}>🍽️</Text>
        </View>
        <Text style={[styles.appName, { color: colors.textPrimary }]}>
          Meal<Text style={{ color: colors.primary }}>ify</Text>
        </Text>
      </View>

      <Text style={[styles.tagline, { color: colors.textSecondary }]}>
        Discover · Cook · Enjoy
      </Text>

      <Text style={[styles.poweredBy, { color: colors.textMuted }]}>
        Powered by Mealify
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  blob1: {
    position: 'absolute',
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: width * 0.375,
    top: -width * 0.2,
    right: -width * 0.2,
  },
  blob2: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    bottom: -width * 0.15,
    left: -width * 0.15,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },
  iconEmoji: {
    fontSize: 48,
  },
  appName: {
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  tagline: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  poweredBy: {
    position: 'absolute',
    bottom: 40,
    fontSize: 12,
    fontWeight: '400',
    letterSpacing: 0.3,
  },
});

export default SplashScreen;