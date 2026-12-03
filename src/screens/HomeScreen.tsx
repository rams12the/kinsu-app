
import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
  Keyboard,
} from 'react-native';

import type { ServiceRequest } from './OffersScreen';
import BottomNav from './componentes/BottomNav';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

type HomeProps = {
  name: string;
  onPublish: (request: ServiceRequest) => void;
  onBack: () => void;
};

export default function HomeScreen({
  name,
  onPublish,
  onBack,
}: HomeProps) {

  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [service, setService] = useState('');
  const [address, setAddress] = useState('');
  const [timing, setTiming] = useState('urgent');

  const [date, setDate] = useState(
    new Date(Date.now() + 3600000)
  );

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateConfirmed, setDateConfirmed] = useState(false);

  const completed = [
    description.trim().length > 0,
    photos.length > 0,
    service !== '',
    address.trim().length > 0,
    timing === 'urgent' || dateConfirmed,
  ].filter(Boolean).length;

  const canPublish = completed === 5;

  const selectPhotos = async () => {

    Keyboard.dismiss();

    try {

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: 3,
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhotos(
          result.assets.slice(0, 3).map(asset => asset.uri)
        );
      }

    } catch {
      Alert.alert(
        'Error',
        'No se pudieron seleccionar las fotografías.'
      );
    }
  };

  const publishRequest = () => {

    if (!canPublish) {
      return;
    }

    if (timing === 'scheduled' && date.getTime() <= Date.now()) {
      Alert.alert('Selecciona una fecha futura');
      return;
    }

    Keyboard.dismiss();

    onPublish({
      description: description.trim(),
      service: service,
      timing: timing === 'urgent'
        ? 'HOY'
        : date.toLocaleDateString('es-MX'),
    });
  };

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

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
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

            <View style={styles.greetingRow}>

              <Text style={styles.smallLabel}>
                HOLA, {name.split(' ')[0].toUpperCase()}
              </Text>

              <Text style={styles.smallLabel}>
                {completed} DE 5 LISTOS
              </Text>

            </View>

            <Text style={styles.title}>
              ¿Qué se
            </Text>

            <Text style={styles.secondTitle}>
              <Text style={styles.italic}>descompuso</Text>?
            </Text>

            <View style={styles.firstRow}>

              <View
                style={[
                  styles.tile,
                  styles.descriptionTile,
                  description.trim().length > 0 && styles.filledTile,
                ]}
              >

                <Text style={styles.smallLabel}>
                  ¿QUÉ PASÓ?
                </Text>

                <TextInput
                  style={[
                    styles.descriptionInput,
                    description.trim()
                      ? styles.filledDescription
                      : null,
                  ]}
                  placeholder={'Describe el\nproblema'}
                  placeholderTextColor="#A3A3A3"
                  multiline
                  maxLength={500}
                  value={description}
                  onChangeText={setDescription}
                />

              </View>

              <TouchableOpacity
                style={[styles.tile, styles.photoTile]}
                activeOpacity={0.8}
                onPress={selectPhotos}
                onLongPress={() => setPhotos([])}
              >

                {photos.length > 0 ? (

                  <>

                    <Image
                      source={{ uri: photos[0] }}
                      style={styles.photoPreview}
                      resizeMode="cover"
                    />

                    <View style={styles.photoOverlay} />

                  </>

                ) : (

                  <Ionicons
                    name="camera-outline"
                    size={100}
                    color="#2B2B2B"
                    style={styles.cameraIcon}
                  />

                )}

                <Text style={styles.smallLabel}>
                  FOTOS
                </Text>

                <Text style={styles.photoCounter}>
                  {photos.length}/3
                </Text>

              </TouchableOpacity>

            </View>

            <View style={styles.secondRow}>

              <View
                style={[
                  styles.tile,
                  styles.serviceTile,
                  service !== '' && styles.filledTile,
                ]}
              >

                <Text style={styles.smallLabel}>
                  OFICIO
                </Text>

                <View style={styles.serviceOptions}>

                  {['Plomería', 'Electricidad'].map(option => (

                    <TouchableOpacity
                      key={option}
                      onPress={() => {
                        Keyboard.dismiss();
                        setService(option);
                      }}
                    >

                      <Text
                        style={[
                          styles.serviceText,
                          service !== '' && styles.unselectedService,
                          service === option && styles.selectedService,
                        ]}
                      >
                        {option}
                      </Text>

                    </TouchableOpacity>

                  ))}

                </View>

              </View>

              <View style={[styles.tile, styles.addressTile]}>

                <Text style={styles.smallLabel}>
                  DIRECCIÓN
                </Text>

                <TextInput
                  style={styles.addressInput}
                  placeholder={'Calle 21 #104,\nAltabrisa'}
                  placeholderTextColor="#555555"
                  multiline
                  value={address}
                  onChangeText={setAddress}
                />

                <View style={styles.addressPrivacy}>

                  <Ionicons
                    name="shield-checkmark"
                    size={16}
                    color="#050505"
                  />

                  <Text style={styles.addressPrivacyText}>
                    Solo la ve quien elijas
                  </Text>

                </View>

              </View>

            </View>

            <View style={[styles.tile, styles.timingTile]}>

              <Text style={styles.smallLabel}>
                ¿CUÁNDO?
              </Text>

              <View style={styles.timingOptions}>

                <TouchableOpacity
                  style={[
                    styles.timingButton,
                    timing === 'urgent' && styles.activeTiming,
                  ]}
                  onPress={() => {
                    Keyboard.dismiss();
                    setTiming('urgent');
                  }}
                >

                  <Ionicons
                    name="flash"
                    size={19}
                    color={
                      timing === 'urgent'
                        ? '#050505'
                        : '#F2F2F2'
                    }
                  />

                  <Text
                    style={[
                      styles.timingText,
                      timing === 'urgent' && styles.activeTimingText,
                    ]}
                  >
                    Urgente
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.timingButton,
                    timing === 'scheduled' && styles.activeTiming,
                  ]}
                  onPress={() => {

                    Keyboard.dismiss();

                    if (date.getTime() <= Date.now()) {
                      setDate(new Date(Date.now() + 3600000));
                      setDateConfirmed(false);
                    }

                    setShowDatePicker(true);
                  }}
                >

                  <Ionicons
                    name="calendar-outline"
                    size={19}
                    color={
                      timing === 'scheduled'
                        ? '#050505'
                        : '#F2F2F2'
                    }
                  />

                  <Text
                    style={[
                      styles.timingText,
                      timing === 'scheduled' && styles.activeTimingText,
                    ]}
                  >
                    Programar
                  </Text>

                </TouchableOpacity>

              </View>

              {timing === 'scheduled' && dateConfirmed && (

                <Text style={styles.selectedDate}>
                  {date.toLocaleString('es-MX')}
                </Text>

              )}

            </View>

            <TouchableOpacity
              style={[
                styles.publishButton,
                canPublish && styles.activePublishButton,
              ]}
              disabled={!canPublish}
              activeOpacity={0.8}
              onPress={publishRequest}
            >

              <Text
                style={[
                  styles.publishText,
                  canPublish && styles.activePublishText,
                ]}
              >
                Publicar solicitud
              </Text>

              {canPublish && (
                <Text style={styles.publishArrow}>→</Text>
              )}

            </TouchableOpacity>

          </ScrollView>

        </KeyboardAvoidingView>

      </SafeAreaView>

      <BottomNav activeTab="home" />

      <Modal
        visible={showDatePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >

        <View style={styles.modalOverlay}>

          <SafeAreaView style={styles.modalContent}>

            <Text style={styles.modalTitle}>
              Programa tu servicio
            </Text>

            <Text style={styles.modalSubtitle}>
              Selecciona la fecha y hora
            </Text>

            <DateTimePicker
              value={date}
              mode="datetime"
              display="spinner"
              minimumDate={new Date()}
              themeVariant="dark"
              locale="es-MX"
              onValueChange={(_, selectedDate) => {
                if (selectedDate) {
                  setDate(selectedDate);
                }
              }}
            />

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={() => {

                if (date.getTime() <= Date.now()) {
                  Alert.alert('Selecciona una fecha futura');
                  return;
                }

                setTiming('scheduled');
                setDateConfirmed(true);
                setShowDatePicker(false);
              }}
            >

              <Text style={styles.confirmText}>
                Confirmar fecha y hora
              </Text>

            </TouchableOpacity>

          </SafeAreaView>

        </View>

      </Modal>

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
    paddingHorizontal: 16,
  },

  scrollContent: {
    paddingBottom: 24,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginTop: 8,
    marginBottom: 22,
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

  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  smallLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#8E8E8E',
  },

  title: {
    fontFamily: 'Inter_500Medium',
    fontSize: 45,
    lineHeight: 54,
    letterSpacing: -2,
    color: '#F2F2F2',
  },

  secondTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 45,
    lineHeight: 62,
    color: '#F2F2F2',
    marginTop: -9,
    marginBottom: 18,
  },

  italic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 49,
  },

  firstRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },

  secondRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },

  tile: {
    backgroundColor: '#0F0F0F',
    borderColor: '#2B2B2B',
    borderWidth: 1,
    borderRadius: 7,
    padding: 15,
  },

  filledTile: {
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
  },

  descriptionTile: {
    flex: 2,
    height: 196,
  },

  descriptionInput: {
    flex: 1,
    fontFamily: 'Inter_500Medium',
    fontSize: 23,
    color: '#F2F2F2',
    marginTop: 18,
    textAlignVertical: 'top',
  },

  filledDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    lineHeight: 23,
    color: '#050505',
  },

  photoTile: {
    flex: 1,
    height: 196,
    padding: 10,
    overflow: 'hidden',
  },

  cameraIcon: {
    position: 'absolute',
    right: -20,
    bottom: 28,
  },

  photoPreview: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },

  photoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  photoCounter: {
    position: 'absolute',
    bottom: 16,
    left: 15,
    fontFamily: 'Inter_500Medium',
    fontSize: 30,
    color: '#F2F2F2',
  },

  serviceTile: {
    flex: 1,
    minHeight: 128,
    padding: 12,
  },

  serviceOptions: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  serviceText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#A3A3A3',
    paddingVertical: 3,
  },

  unselectedService: {
    color: '#8E8E8E',
  },

  selectedService: {
    fontFamily: 'Inter_700Bold',
    color: '#050505',
  },

  addressTile: {
    flex: 2,
    minHeight: 128,
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
    padding: 13,
  },

  addressInput: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 21,
    color: '#050505',
    letterSpacing: -0.7,
    marginTop: 6,
    marginBottom: 5,
    minHeight: 48,
  },

  addressPrivacy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  addressPrivacyText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: '#777777',
  },

  timingTile: {
    padding: 18,
    marginBottom: 8,
  },

  timingOptions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },

  timingButton: {
    flex: 1,
    height: 42,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#2B2B2B',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  activeTiming: {
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
  },

  timingText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#F2F2F2',
  },

  activeTimingText: {
    color: '#050505',
  },

  selectedDate: {
    fontFamily: 'Inter_400Regular',
    color: '#A3A3A3',
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },

  publishButton: {
    height: 56,
    borderRadius: 7,
    backgroundColor: '#0F0F0F',
    borderWidth: 1,
    borderColor: '#2B2B2B',
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  activePublishButton: {
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
  },

  publishText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 18,
    color: '#A3A3A3',
  },

  activePublishText: {
    color: '#050505',
  },

  publishArrow: {
    fontSize: 26,
    color: '#050505',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: '#0F0F0F',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },

  modalTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 24,
    color: '#F2F2F2',
  },

  modalSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#8E8E8E',
    marginTop: 8,
  },

  confirmButton: {
    backgroundColor: '#EDEDED',
    padding: 17,
    borderRadius: 7,
    alignItems: 'center',
    marginTop: 15,
  },

  confirmText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
    color: '#050505',
  },

});
