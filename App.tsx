import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';
import { useAppDispatch } from './src/hooks/redux';
import { loadFavorites } from './src/store/slices/favoritesSlice';
import { loadTheme } from './src/store/slices/themeSlice';

const AppInit: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadFavorites());
    dispatch(loadTheme());
  }, [dispatch]);

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const [splashDone, setSplashDone] = useState(false);

  if (!splashDone) {
    return <SplashScreen onFinish={() => setSplashDone(true)} />;
  }

  return <AppNavigator />;
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppInit>
        <AppContent />
      </AppInit>
    </Provider>
  );
};

export default App;