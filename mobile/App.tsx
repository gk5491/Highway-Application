import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';

type Screen = 'splash' | 'home';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');

  return (
    <SafeAreaProvider>
      {currentScreen === 'splash' ? (
        <SplashScreen onContinue={() => setCurrentScreen('home')} />
      ) : (
        <HomeScreen onBack={() => setCurrentScreen('splash')} />
      )}
    </SafeAreaProvider>
  );
}
