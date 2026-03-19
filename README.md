

**Mealify - A modern, feature-rich recipe finder built with React Native CLI**

---

## 📱 Screenshots

| iOS 26 (Liquid Glass) | iOS 18 | Android |
|:---:|:---:|:---:|
| ![iOS 26](src/assets/iOS26.2.png) | ![iOS 18](src/assets/iOS18.png) | ![Android](src/assets/Android.png) |
| Native Liquid Glass tab bar | System blur tab bar | Material You tab bar |

---

## ✨ Features

### Core Features
| Feature | Description |
|---|---|
| 🏠 **Home Screen** | Featured random meal, "This Week's Top Picks" horizontal scroll, category browser, meal grid |
| 🔍 **Smart Search** | 3 modes — By Name (live), By Ingredient, Filter by Area + Category |
| 📄 **Recipe Detail** | Full-bleed hero image, ingredients with serving calculator, step-by-step instructions, YouTube |
| ❤️ **Favorites** | Save/remove recipes, persisted across app restarts via AsyncStorage |
| 📂 **Category View** | Browse all meals in any category |
| 💫 **Splash Screen** | Branded launch screen with app logo |

### Bonus Features
| Feature | Description |
|---|---|
| 🌙 **Theme Toggle** | Light / Dark mode with persistent preference |
| 🍽️ **Serving Calculator** | Scale ingredient quantities for 1–50 servings in real time |
| 🥕 **Ingredient Search** | Find recipes by what's in your fridge |
| 🎛️ **Filter by Area + Category** | 27 cuisines × 14 categories filter chips |
| 🏆 **Top Picks Section** | 5 parallel random meals fetched via `Promise.all` |
| 💎 **Liquid Glass UI** | iOS 26 native Liquid Glass on tab bar, buttons, cards |

---

## 🛠 Tech Stack

| Technology                             | Version | Purpose                             |
| -------------------------------------- | ------- | ----------------------------------- |
| **React Native CLI**                   | 0.84.1  | Core mobile app framework           |
| **React**                              | 19.2.3  | UI library                          |
| **TypeScript**                         | 5.x     | Type safety                         |
| **Redux Toolkit** (`@reduxjs/toolkit`) | 2.11.2  | API calls + global state management |
| **React Redux**                        | 9.2.0   | Binding Redux with React            |
| **React Navigation (Core)**            | 7.1.33  | Navigation container                |
| **Native Stack Navigator**             | 7.14.5  | Stack-based navigation              |
| **Bottom Tabs Navigator**              | 7.15.5  | Tab-based navigation                |
| **AsyncStorage**                       | 2.2.0   | Local storage (favorites, theme)    |
| **Lucide React Native**                | 0.577.0 | Modern icon system                  |
| **@callstack/liquid-glass**            | 0.7.0   | iOS-style glass UI effect           |
| **react-native-safe-area-context**     | 5.5.2   | Safe area handling                  |
| **react-native-screens**               | 4.24.0  | Native screen optimization          |
| **react-native-svg**                   | 15.15.4 | SVG rendering (icons/graphics)      |
| **@react-native/new-app-screen**       | 0.84.1  | Default RN new app screen utilities |
| **TheMealDB API**                      | Free v1 | Recipe data source                  |

---

## 📁 Project Structure

```
Mealify/
├── App.tsx
└── src/
    ├── types/
    │   └── index.ts
    │
    ├── constants/
    │   ├── index.ts
    │   └── theme.ts
    │
    ├── utils/
    │   ├── api.ts
    │   ├── helpers.ts
    │   └── storage.ts
    │
    ├── store/
    │   ├── index.ts
    │   └── slices/
    │       ├── mealsSlice.ts
    │       ├── favoritesSlice.ts
    │       └── themeSlice.ts
    │
    ├── hooks/
    │   ├── redux.ts
    │   └── useTheme.ts
    │
    ├── components/
    │   ├── FeaturedCard.tsx
    │   ├── TopPicksCard.tsx
    │   ├── MealCard.tsx
    │   ├── CategoryChip.tsx
    │   ├── SearchBar.tsx
    │   ├── ServingCalculator.tsx
    │   ├── YoutubePlayer.tsx
    │   ├── LiquidGlassCard.tsx
    │   ├── LiquidGlassTab.tsx
    │   ├── ThemeToggle.tsx
    │   ├── SkeletonLoader.tsx
    │   ├── EmptyState.tsx
    │   └── ErrorState.tsx
    │
    ├── screens/
    │   ├── SplashScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── SearchScreen.tsx
    │   ├── FavoritesScreen.tsx
    │   ├── RecipeDetailScreen.tsx
    │   └── CategoryMealsScreen.tsx
    │
    └── navigation/
        └── AppNavigator.tsx
```

---

## 🚀 Setup Instructions

### Prerequisites

Make sure your React Native development environment is set up:

- **Node.js** >= 18
- **React Native CLI** environment ([guide](https://reactnative.dev/docs/environment-setup))
- **iOS**: macOS + Xcode 26+
- **Android**: Android Studio + JDK 17 + Android SDK

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/nikul6/Mealify.git
cd Mealify

# 2. Install dependencies
npm install or yarn install

# 3. iOS — install CocoaPods
cd ios && pod install && cd ..
```

### Running the App

```bash
# ── iOS ──────────────────────────────
npx react-native run-ios

# Run on a specific simulator
npx react-native run-ios --simulator="iPhone 17 Pro Max"

# ── Android ──────────────────────────────
npx react-native run-android
```
---

## 🌐 API Integration

All data is sourced from **[TheMealDB](https://www.themealdb.com/api.php)** free tier (v1).

| Endpoint | Used For |
|---|---|
| `/random.php` | Featured meal of the day |
| `/random.php` × 5 | Top Picks (parallel `Promise.all`) |
| `/categories.php` | Category list with icons |
| `/filter.php?c=` | Meals by category |
| `/filter.php?a=` | Meals by cuisine area |
| `/filter.php?i=` | Meals by ingredient |
| `/search.php?s=` | Search meals by name (live) |
| `/lookup.php?i=` | Full meal details by ID |
| `/list.php?a=list` | All available areas |

### Error Handling Strategy
- All thunks use `rejectWithValue` for typed error propagation
- Network timeout: 10 seconds per request
- Loading states: `idle → loading → succeeded | failed`
- Every screen has a retry button on error
- Ingredient measures use `Unicode fraction → decimal` parsing for serving calculator

---

## 🏗 Redux Architecture

```
store/
├── mealsSlice
│   ├── searchMeals              - /search.php?s=
│   ├── searchMealsByIngredient  - /filter.php?i=
│   ├── fetchRandomMeal          - /random.php  (featured card)
│   ├── fetchTopPicks            - Promise.all(5× /random.php)
│   ├── fetchCategories          - /categories.php
│   ├── fetchMealsByCategory     - /filter.php?c=
│   ├── fetchMealById            - /lookup.php?i=
│   └── fetchMealsByArea         - /filter.php?a=
│
├── favoritesSlice
│   ├── loadFavorites            - AsyncStorage read (app startup)
│   ├── addFavorite              - AsyncStorage write + in-memory
│   └── removeFavorite           → AsyncStorage delete + in-memory
│
└── themeSlice
    ├── loadTheme                - AsyncStorage read (app startup)
    ├── setTheme                 - AsyncStorage write
    └── toggleTheme              - instant toggle + background persist
```
---

## 📋 Assignment Checklist

### Core Requirements
- [x] React Native CLI
- [x] TypeScript — fully typed codebase
- [x] React Navigation — Stack + Native Bottom Tabs
- [x] Redux Toolkit — all API calls + global state
- [x] AsyncStorage — favorites + theme persistence
- [x] Search for meals
- [x] Display recipe cards (image, name, category)
- [x] Recipe details screen (ingredients, instructions)
- [x] Loading states (custom skeleton loaders)
- [x] Error handling (retry-able error states)
- [x] Clean folder structure (`src/components`, `src/screens`, etc.)

### Bonus Features
- [x] Save Favorites
- [x] Theme Toggle (Light / Dark)
- [x] Liquid Glass UI (iOS 26 + older iOS fallback + Android fallback)
- [x] Serving Size Calculator
- [x] Search by Ingredient
- [x] Filter by Area + Category (Smart Search)
- [x] This Week's Top Picks (parallel API thunks)
- [x] Splash Screen
- [x] YouTube recipe video (opens native app)
- [x] Smooth transitions (native stack animations)

---

## 📦 Dependencies

```json
{
    "@callstack/liquid-glass": "^0.7.0",
    "@react-native-async-storage/async-storage": "^2.2.0",
    "@react-native/new-app-screen": "0.84.1",
    "@react-navigation/bottom-tabs": "^7.15.5",
    "@react-navigation/native": "^7.1.33",
    "@react-navigation/native-stack": "^7.14.5",
    "@reduxjs/toolkit": "^2.11.2",
    "lucide-react-native": "^0.577.0",
    "react": "19.2.3",
    "react-native": "0.84.1",
    "react-native-safe-area-context": "^5.5.2",
    "react-native-screens": "^4.24.0",
    "react-native-svg": "^15.15.4",
    "react-redux": "^9.2.0"
}
```

---

## 🔗 Reference Links

- [TheMealDB API](https://www.themealdb.com/api.php)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/introduction/getting-started)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage)
- [Lucide React Native](https://lucide.dev/guide/packages/lucide-react-native)
- [Liquid Glass](https://github.com/callstack/liquid-glass)
- [Native Bottom Tabs Navigator](https://reactnavigation.org/docs/native-bottom-tab-navigator)

---

## 👤 Author

Built for the **Dev Innovations Labs** React Native Developer Assignment.

---

<div align="center">
  <sub>Powered by Mealify · Built with using React Native</sub>
</div>