import React from 'react';
import { Platform, StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createNativeBottomTabNavigator,
} from '@react-navigation/bottom-tabs/unstable';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../types';
import { useTheme } from '../hooks/useTheme';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import CategoryMealsScreen from '../screens/CategoryMealsScreen';
import { Home, Search, Heart } from 'lucide-react-native';

const Stack = createNativeStackNavigator<RootStackParamList>();

const sfIcon = (focused: boolean, defaultName: string, focusedName: string) =>
  Platform.select({
    ios: {
      type: 'sfSymbol' as const,
      name: focused ? focusedName : defaultName,
    },
  });

const NativeTab = (createNativeBottomTabNavigator as () => any)();

const IOSMainTabs: React.FC = () => {
  const { colors, isDark } = useTheme();

  return (
    <NativeTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: {
          backgroundColor: isDark
            ? 'rgba(26,26,36,0.92)'
            : 'rgba(250,250,252,0.92)',
        },
        tabBarBlurEffect: isDark
          ? 'systemThickMaterialDark'
          : 'systemThickMaterialLight',
        tabBarMinimizeBehavior: 'onScrollDown',
      }}>

      <NativeTab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarActiveTintColor: colors.primary,
          tabBarIcon: ({ focused }: { focused: boolean }) =>
            sfIcon(focused, 'house', 'house.fill'),
        }}
      />

      <NativeTab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarActiveTintColor: colors.primary,
          tabBarSystemItem: 'search',
          tabBarIcon: ({ focused }: { focused: boolean }) =>
            sfIcon(focused, 'magnifyingglass', 'magnifyingglass'),
        }}
      />

      <NativeTab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Saved',
          tabBarActiveTintColor: colors.primary,
          tabBarIcon: ({ focused }: { focused: boolean }) =>
            sfIcon(focused, 'heart', 'heart.fill'),
        }}
      />
    </NativeTab.Navigator>
  );
};

const AndroidTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const iconSize = 22;

  const tabs = [
    { name: 'Home', icon: (f: boolean) => <Home size={iconSize} color={f ? colors.primary : colors.textMuted} strokeWidth={f ? 2.2 : 1.6} />, label: 'Home' },
    { name: 'Search', icon: (f: boolean) => <Search size={iconSize} color={f ? colors.primary : colors.textMuted} strokeWidth={f ? 2.2 : 1.6} />, label: 'Search' },
    { name: 'Favorites', icon: (f: boolean) => <Heart size={iconSize} color={f ? colors.primary : colors.textMuted} fill={f ? colors.primary : 'transparent'} strokeWidth={f ? 2.2 : 1.6} />, label: 'Saved' },
  ];

  return (
    <View style={[
      androidBarStyles.bar,
      {
        backgroundColor: colors.backgroundSecondary,
        borderTopColor: colors.glassBorder,
        paddingBottom: insets.bottom,
      },
    ]}>
      {tabs.map((tab, index) => {
        const focused = state.index === index;
        const route = state.routes[index];

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(tab.name);
        };

        return (
          <TouchableOpacity
            key={tab.name}
            style={androidBarStyles.tabItem}
            onPress={onPress}
            activeOpacity={0.7}>
            <View style={[
              androidBarStyles.pill,
              focused && { backgroundColor: `${colors.primary}1A` },
            ]}>
              {tab.icon(focused)}
            </View>
            <Text style={[
              androidBarStyles.label,
              {
                color: focused ? colors.primary : colors.textMuted,
                fontWeight: focused ? '700' : '500'
              },
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const androidBarStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  tabItem: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  pill: {
    width: 56,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 10,
    letterSpacing: 0.1,
    includeFontPadding: false,
  },
});

const AndroidTab = (createBottomTabNavigator as () => any)();

const AndroidMainTabs: React.FC = () => (
  <AndroidTab.Navigator
    tabBar={(props: BottomTabBarProps) => <AndroidTabBar {...props} />}
    screenOptions={{ headerShown: false }}>
    <AndroidTab.Screen name="Home" component={HomeScreen} />
    <AndroidTab.Screen name="Search" component={SearchScreen} />
    <AndroidTab.Screen name="Favorites" component={FavoritesScreen} />
  </AndroidTab.Navigator>
);


const MainTabs: React.FC = () =>
  Platform.OS === 'ios' ? <IOSMainTabs /> : <AndroidMainTabs />;

const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="CategoryMeals"
        component={CategoryMealsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AreaMeals"
        component={CategoryMealsScreen}
        options={{ animation: 'slide_from_right' }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;