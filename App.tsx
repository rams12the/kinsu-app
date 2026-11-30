
import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import {
  InstrumentSerif_400Regular_Italic,
} from '@expo-google-fonts/instrument-serif';

import SplashScreen from './src/screens/SplashScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';

type Screen = 'splash' | 'welcome' | 'register' | 'home';

export default function App() {

  const [screen, setScreen] = useState<Screen>('splash');
  const [userName, setUserName] = useState('');

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    InstrumentSerif_400Regular_Italic,
  });

  useEffect(() => {

    if (fontsLoaded) {

      const timer = setTimeout(() => {
        setScreen('welcome');
      }, 2000);

      return () => clearTimeout(timer);
    }

  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>

      <StatusBar hidden />

      {screen === 'splash' && (
        <SplashScreen />
      )}

      {screen === 'welcome' && (
        <WelcomeScreen
          onRegister={() => setScreen('register')}
        />
      )}

      {screen === 'register' && (
        <RegisterScreen
          onBack={() => setScreen('welcome')}
          onRegister={(name) => {
            setUserName(name);
            setScreen('home');
          }}
        />
      )}

      {screen === 'home' && (
        <HomeScreen name={userName} />
      )}

    </SafeAreaProvider>
  );
}
