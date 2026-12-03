
import { useEffect, useState } from 'react';
import { View } from 'react-native';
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
import OffersScreen from './src/screens/OffersScreen';

import type {
  ServiceRequest,
} from './src/screens/OffersScreen';

type Screen =
  | 'splash'
  | 'welcome'
  | 'register'
  | 'home'
  | 'offers';

export default function App() {

  const [screen, setScreen] = useState<Screen>('splash');
  const [userName, setUserName] = useState('');

  const [request, setRequest] =
    useState<ServiceRequest | null>(null);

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
            setRequest(null);
            setScreen('home');
          }}
        />
      )}

      {(screen === 'home' || screen === 'offers') && (
        <View
          style={{
            flex: 1,
            display: screen === 'home' ? 'flex' : 'none',
          }}
        >

          <HomeScreen
            name={userName}
            onBack={() => {
              setScreen('register');
            }}
            onPublish={(newRequest) => {
              setRequest(newRequest);
              setScreen('offers');
            }}
          />

        </View>
      )}

      {screen === 'offers' && request && (
        <OffersScreen
          name={userName}
          request={request}
          onBack={() => setScreen('home')}
        />
      )}

    </SafeAreaProvider>
  );
}
