import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export type Tab = 'home' | 'activity' | 'profile';

type Props = {
  activeTab?: Tab;
  onTab: (tab: Tab) => void;
};

export default function BottomNav({
  activeTab = 'home',
  onTab,
}: Props) {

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

          const color =
            activeTab === tab.id
              ? '#F2F2F2'
              : '#8E8E8E';

          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tab}
              activeOpacity={0.7}
              onPress={() => onTab(tab.id)}
            >

              <Ionicons
                name={tab.icon}
                size={21}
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
    height: 54,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
  },
});