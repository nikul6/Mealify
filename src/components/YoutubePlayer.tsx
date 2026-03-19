import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Text,
  Linking,
  Alert,
} from 'react-native';
import { Youtube } from 'lucide-react-native';
import { useTheme } from '../hooks/useTheme';
import { BORDER_RADIUS, SPACING } from '../constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PLAYER_WIDTH = SCREEN_WIDTH - 32;
const PLAYER_HEIGHT = Math.round(PLAYER_WIDTH * (9 / 16));

interface YoutubePlayerProps {
  videoId: string;
  youtubeUrl: string;
}

const YoutubePlayer: React.FC<YoutubePlayerProps> = ({ videoId, youtubeUrl }) => {
  const { colors } = useTheme();
  const [imageError, setImageError] = useState(false);

  const thumbnail = imageError ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  const openYoutube = async () => {
    const appUrl = `youtube://watch?v=${videoId}`;
    const canOpenApp = await Linking.canOpenURL(appUrl).catch(() => false);

    if (canOpenApp) {
      await Linking.openURL(appUrl);
    } else {
      await Linking.openURL(youtubeUrl).catch(() =>
        Alert.alert('Error', 'Could not open YouTube'),
      );
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={openYoutube}
      activeOpacity={0.88}>

      <Image
        source={{ uri: thumbnail }}
        style={styles.thumbnail}
        resizeMode="cover"
        onError={() => setImageError(true)}
      />

      <View style={[styles.bottomBar, { backgroundColor: 'rgba(0,0,0,0.72)' }]}>
        <Youtube size={22} color={colors.primary} strokeWidth={2} />
        <Text style={styles.bottomText}>Open in YouTube</Text>
        <View style={[styles.openPill, { backgroundColor: colors.primary }]}>
          <Text style={styles.openPillText}>Watch ↗</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: PLAYER_HEIGHT,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#111',
  },
  thumbnail: {
    ...StyleSheet.absoluteFillObject,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    gap: 8,
  },
  bottomText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  openPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  openPillText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default YoutubePlayer;