
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

type Tab = 'home' | 'activity' | 'profile';

type BottomNavProps = {
  activeTab?: Tab;
};

export default function BottomNav({
  activeTab = 'home',
}: BottomNavProps) {

  const tabs = [
    {
      id: 'home',
      label: 'INICIO',
      icon: 'home-outline',
    },
    {
      id: 'activity',
      label: 'ACTIVIDAD',
      icon: 'time-outline',
    },
    {
      id: 'profile',
      label: 'PERFIL',
      icon: 'person-outline',
    },
  ] as const;

  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={styles.container}
    >

      <View style={styles.navigation}>

        {tabs.map(tab => {

          const isActive = activeTab === tab.id;

          const color = isActive
            ? '#F2F2F2'
            : '#8E8E8E';

          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tab}
              activeOpacity={0.7}
              disabled={isActive}
              onPress={() => {
                Alert.alert(
                  'Próximamente',
                  'Esta sección estará disponible en una próxima versión.'
                );
              }}
            >

              <Ionicons
                name={tab.icon}
                size={19}
                color={color}
              />

              <Text style={[styles.label, { color }]}>
                {tab.label}
              </Text>

            </TouchableOpacity>
          );
        })}

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#0F0F0F',
  },

  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    height: '100%',
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 1,
  },

});
