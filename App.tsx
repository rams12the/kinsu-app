
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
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

import OffersScreen, {
  DashboardScreen,
} from './src/screens/OffersScreen';

import ActivityScreen from './src/screens/ActivityScreen';
import ServiceScreen from './src/screens/ServiceScreen';
import PaymentResultScreen from './src/screens/PaymentResultScreen';

import {
  getOffers,
  advanceService,
} from './src/screens/serviceFlow';

import type {
  ServiceRequest,
  RequestRecord,
  Technician,
  ServiceReview,
} from './src/screens/serviceFlow';

import type {
  Tab,
} from './src/screens/componentes/BottomNav';

type Screen =
  | 'splash'
  | 'welcome'
  | 'register'
  | 'home'
  | 'dashboard'
  | 'technicians'
  | 'activity'
  | 'service'
  | 'cash';

export default function App() {

  const [screen, setScreen] =
    useState<Screen>('splash');

  const [userName, setUserName] =
    useState('');

  const [records, setRecords] =
    useState<RequestRecord[]>([]);

  const [activeId, setActiveId] =
    useState<string | null>(null);

  const [returnScreen, setReturnScreen] =
    useState<'dashboard' | 'activity'>('dashboard');

  const [now, setNow] =
    useState(Date.now());

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    InstrumentSerif_400Regular_Italic,
  });

  useEffect(() => {

    if (!fontsLoaded) {
      return;
    }

    const timer = setTimeout(() => {
      setScreen('welcome');
    }, 2200);

    return () => clearTimeout(timer);

  }, [fontsLoaded]);

  useEffect(() => {

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  useEffect(() => {

    setRecords(previous => {

      let changed = false;

      const updated = previous.map(record => {

        const next = advanceService(record, now);

        if (next !== record) {
          changed = true;
        }

        return next;
      });

      return changed ? updated : previous;

    });

  }, [now]);

  const activeRequest = records.find(
    record => record.id === activeId
  );

  const navigateHome = () => {
    setActiveId(null);
    setScreen('home');
  };

  const handleTab = (tab: Tab) => {

    if (tab === 'home') {
      navigateHome();
    }

    if (tab === 'activity') {
      setScreen('activity');
    }

    if (tab === 'profile') {
      Alert.alert(
        'Perfil',
        'Esta sección estará disponible próximamente.'
      );
    }
  };

  const newRequest = () => {
    setActiveId(null);
    setScreen('home');
  };

  const publishRequest = (request: ServiceRequest) => {

    const timestamp = Date.now();

    const record: RequestRecord = {
      ...request,
      id: `${timestamp}-${Math.random()}`,
      createdAt: timestamp,
      status: 'open',
      selected: null,
      startedAt: null,
    };

    setRecords(previous => [
      record,
      ...previous,
    ]);

    setNow(timestamp);
    setActiveId(record.id);
    setReturnScreen('dashboard');
    setScreen('dashboard');
  };

  const openRequest = (
    id: string,
    origin: 'dashboard' | 'activity'
  ) => {

    const record = records.find(
      item => item.id === id
    );

    if (!record || record.status === 'cancelled') {
      return;
    }

    setActiveId(id);
    setReturnScreen(origin);

    if (record.status === 'open') {
      setScreen('technicians');
    } else {
      setScreen('service');
    }
  };

  const updateRequest = (
    id: string,
    changes: Partial<RequestRecord>
  ) => {

    setRecords(previous =>
      previous.map(record =>
        record.id === id
          ? { ...record, ...changes }
          : record
      )
    );
  };

  const acceptOffer = (technician: Technician) => {

    if (!activeRequest) {
      return;
    }

    const timestamp = Date.now();

    const available = getOffers(
      activeRequest,
      timestamp
    ).find(offer => offer.id === technician.id);

    if (!available) {

      setNow(timestamp);

      Alert.alert(
        'Oferta no disponible',
        'Tu solicitud continúa activa y puede recibir más ofertas.'
      );

      return;
    }

    updateRequest(activeRequest.id, {
      status: 'scheduled',
      selected: available,
      acceptedAt: timestamp,
      startedAt: null,
      finishedAt: undefined,
    });

    setNow(timestamp);
    setScreen('service');
  };

  const cancelService = () => {

    if (!activeRequest) {
      return;
    }

    const timestamp = Date.now();

    const current = advanceService(
      activeRequest,
      timestamp
    );

    if (current.status !== 'scheduled') {

      setNow(timestamp);

      Alert.alert(
        'No se puede cancelar',
        'El servicio ya ha comenzado o ha terminado.'
      );

      return;
    }

    updateRequest(activeRequest.id, {
      status: 'cancelled',
    });

    setScreen('activity');
  };

  const confirmPayment = () => {

    if (
      !activeRequest ||
      activeRequest.status !== 'finished' ||
      screen !== 'cash'
    ) {
      return;
    }

    updateRequest(activeRequest.id, {
      status: 'paid',
      paidAt: Date.now(),
    });

    setScreen('service');
  };

  const submitReview = (review: ServiceReview) => {

    if (
      !activeRequest ||
      activeRequest.status !== 'paid' ||
      activeRequest.review ||
      review.rating < 1 ||
      review.rating > 5
    ) {
      return;
    }

    updateRequest(activeRequest.id, {
      review,
    });

    navigateHome();
  };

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
        <HomeScreen
          name={userName}
          onPublish={publishRequest}
          onTab={handleTab}
        />
      )}

      {screen === 'dashboard' && (
        <DashboardScreen
          name={userName}
          records={records}
          now={now}
          onNew={newRequest}
          onOpen={(id) => {
            openRequest(id, 'dashboard');
          }}
          onTab={handleTab}
        />
      )}

      {screen === 'activity' && (
        <ActivityScreen
          records={records}
          now={now}
          onOpen={(id) => {
            openRequest(id, 'activity');
          }}
          onTab={handleTab}
        />
      )}

      {screen === 'technicians' && activeRequest && (

        <OffersScreen
          key={activeRequest.id}
          name={userName}
          request={activeRequest}
          now={now}
          onBack={() => {
            setScreen(returnScreen);
          }}
          onAccept={acceptOffer}
          onTab={handleTab}
        />

      )}

      {(screen === 'service' || screen === 'cash') &&
        activeRequest &&
        activeRequest.status !== 'paid' && (

          <ServiceScreen
            key={activeRequest.id}
            request={activeRequest}
            now={now}
            cashScreen={screen === 'cash'}
            onBack={() => {

              if (screen === 'cash') {
                setScreen('service');
              } else {
                setScreen(returnScreen);
              }

            }}
            onTab={handleTab}
            onCancel={cancelService}
            onCash={() => {

              if (activeRequest.status === 'finished') {
                setScreen('cash');
              }

            }}
            onPaid={confirmPayment}
          />

        )}

      {screen === 'service' &&
        activeRequest &&
        activeRequest.status === 'paid' && (
<PaymentResultScreen
  key={activeRequest.id}
  name={userName}
  request={activeRequest}
  onHome={navigateHome}
  onReview={submitReview}
  onReceiptBack={
    returnScreen === 'activity'
      ? () => setScreen('activity')
      : undefined
  }
/>

        )}

    </SafeAreaProvider>
  );
}
