
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

type WelcomeProps = {
  onRegister: () => void;
};

export default function WelcomeScreen({
  onRegister,
}: WelcomeProps) {  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/fondo.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <Image
        source={require('../../assets/images/bienvenida.png')}
        style={styles.heroImage}
        resizeMode="cover"
      />

      <LinearGradient
        colors={[
          'rgba(5,5,5,0.05)',
          'rgba(5,5,5,0.15)',
          'rgba(5,5,5,0.85)',
          '#050505',
        ]}
        locations={[0, 0.4, 0.85, 1]}
        style={styles.gradient}
      />

      <SafeAreaView style={styles.safeArea}>

        <View style={styles.header}>
          <Text style={styles.brand}>kinsu</Text>

          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>

          <Text style={styles.title}>
            <Text style={styles.italic}>Todo</Text>
            {' tiene\narreglo.'}
          </Text>

          <Text style={styles.description}>
            Cuéntanos qué pasó y deja que ellos
            te hagan ofertas, simple.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.8}
            onPress={onRegister}          >
            <Text style={styles.primaryButtonText}>
              Necesito un servicio
            </Text>

            <Text style={styles.primaryArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Próximamente',
                'El registro de profesionales estará disponible en una futura versión.'
              )
            }
          >
            <Text style={styles.secondaryButtonText}>
              Ofrezco mi servicio
            </Text>

            <Text style={styles.secondaryArrow}>→</Text>
          </TouchableOpacity>

        </View>

      </SafeAreaView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },

  background: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },

  heroImage: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '65%',
  },

  gradient: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '65%',
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 8,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brand: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 32,
    color: '#F2F2F2',
  },

  logo: {
    width: 42,
    height: 42,
  },

  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  title: {
  fontFamily: 'Inter_600SemiBold',
  fontSize: 50,
  lineHeight: 68,
  letterSpacing: -2,
  color: '#F2F2F2',
},

italic: {
  fontFamily: 'InstrumentSerif_400Regular_Italic',
  fontSize: 58,
  letterSpacing: 0,
},

  description: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    lineHeight: 23,
    color: '#8E8E8E',
    marginTop: 20,
    marginBottom: 28,
  },

  primaryButton: {
    backgroundColor: '#EDEDED',
    borderRadius: 7,
    height: 58,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  primaryButtonText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    color: '#050505',
  },

  primaryArrow: {
    fontSize: 28,
    color: '#050505',
  },

  secondaryButton: {
    backgroundColor: 'rgba(43,43,43,0.35)',
    borderWidth: 1,
    borderColor: '#2B2B2B',
    borderRadius: 7,
    height: 58,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  secondaryButtonText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    color: '#F2F2F2',
  },

  secondaryArrow: {
    fontSize: 28,
    color: '#F2F2F2',
  },
});
