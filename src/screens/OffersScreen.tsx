
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from './componentes/BottomNav';
import { Ionicons } from '@expo/vector-icons';

export type ServiceRequest = {
  description: string;
  service: string;
  timing: string;
};

type OffersProps = {
  name: string;
  request: ServiceRequest;
  onBack: () => void;
};

export default function OffersScreen({
  name,
  request,
  onBack,
}: OffersProps) {

  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/fondo.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <SafeAreaView
        style={styles.safeArea}
        edges={['top', 'left', 'right']}
      >

        <View style={styles.header}>

<View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>

  <TouchableOpacity
    onPress={onBack}
    activeOpacity={0.7}
    accessibilityLabel="Regresar"
    hitSlop={10}
  >
    <Ionicons
      name="arrow-back"
      size={26}
      color="#F2F2F2"
    />
  </TouchableOpacity>

  <Text style={styles.brand}>kinsu</Text>

</View>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >

          <Text style={styles.greeting}>
            HOLA, {name.split(' ')[0].toUpperCase()}
          </Text>

          <Text style={styles.title}>
            Tienes
          </Text>

          <Text style={styles.secondTitle}>
            3 <Text style={styles.italic}>ofertas.</Text>
          </Text>

          <View style={styles.offerCard}>

            <View style={styles.cardHeader}>

              <Text style={styles.category}>
                {request.service.toUpperCase()} - {request.timing}
              </Text>

              <View style={styles.statusContainer}>

                <View style={styles.statusDot} />

                <Text style={styles.status}>
                  Recibiendo ofertas
                </Text>

              </View>

            </View>

            <Text style={styles.description}>
              {request.description}
            </Text>

            <View style={styles.progressContainer}>

              {[0, 1, 2, 3].map(index => (

                <View
                  key={index}
                  style={[
                    styles.progressBar,
                    index < 2 && styles.progressActive,
                  ]}
                />

              ))}

            </View>

            <Text style={styles.step}>
              Paso 2 de 4 - Elige quién va
            </Text>

            <View style={styles.cardFooter}>

              <View style={styles.avatars}>

                {[0, 1, 2].map(index => (

                  <View
                    key={index}
                    style={[
                      styles.avatar,
                      index > 0 && styles.avatarOverlap,
                    ]}
                  />

                ))}

              </View>

              <View style={styles.priceContainer}>

                <Text style={styles.priceLabel}>
                  DESDE
                </Text>

                <Text style={styles.price}>
                  $350
                </Text>

              </View>

              <TouchableOpacity
                style={styles.offersButton}
                activeOpacity={0.8}
                onPress={() => {
                  Alert.alert(
                    'Ofertas disponibles',
                    'La comparación de profesionales estará disponible en una próxima versión.'
                  );
                }}
              >

                <Text style={styles.buttonText}>
                  Ver ofertas
                </Text>

                <Text style={styles.arrow}>→</Text>

              </TouchableOpacity>

            </View>

          </View>

        </ScrollView>

      </SafeAreaView>

      <BottomNav activeTab="home" />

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
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.6,
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 22,
  },

  brand: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 32,
    color: '#F2F2F2',
  },

  logo: {
    width: 44,
    height: 44,
  },

  content: {
    paddingBottom: 24,
  },

  greeting: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#8E8E8E',
    marginBottom: 14,
  },

  title: {
    fontFamily: 'Inter_500Medium',
    fontSize: 42,
    lineHeight: 54,
    letterSpacing: -2,
    color: '#F2F2F2',
  },

  secondTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 42,
    lineHeight: 64,
    color: '#F2F2F2',
    marginBottom: 24,
  },

  italic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 46,
  },

  offerCard: {
    backgroundColor: '#EDEDED',
    borderRadius: 16,
    padding: 17,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },

  category: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.7,
    color: '#8E8E8E',
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#050505',
  },

  status: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: '#8E8E8E',
  },

  description: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    lineHeight: 19,
    color: '#050505',
    marginBottom: 15,
  },

  progressContainer: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 9,
  },

  progressBar: {
    flex: 1,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#A3A3A3',
  },

  progressActive: {
    backgroundColor: '#050505',
  },

  step: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    letterSpacing: 0.7,
    color: '#050505',
    marginBottom: 10,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  avatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#2B2B2B',
    borderWidth: 2,
    borderColor: '#EDEDED',
  },

  avatarOverlap: {
    marginLeft: -11,
  },

  priceContainer: {
    flex: 1,
  },

  priceLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 9,
    letterSpacing: 0.8,
    color: '#050505',
  },

  price: {
    fontFamily: 'Inter_700Bold',
    fontSize: 19,
    color: '#050505',
  },

  offersButton: {
    backgroundColor: '#0F0F0F',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 39,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  buttonText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    color: '#F2F2F2',
  },

  arrow: {
    fontSize: 22,
    color: '#F2F2F2',
  },

});
