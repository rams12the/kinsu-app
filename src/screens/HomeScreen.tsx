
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
  Pressable,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

import BottomNav from './componentes/BottomNav';
import type { Tab } from './componentes/BottomNav';
import type { ServiceRequest } from './serviceFlow';

type Props = {
  name: string;
  onPublish: (request: ServiceRequest) => void;
  onTab: (tab: Tab) => void;
};

export default function HomeScreen({
  name,
  onPublish,
  onTab,
}: Props) {

  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [service, setService] = useState('');
  const [address, setAddress] = useState('');
  const [showPhotoOptions, setShowPhotoOptions] = useState(false);

  const [timing, setTiming] =
    useState<'' | 'urgent' | 'scheduled'>('');

  const [date, setDate] = useState(
    new Date(Date.now() + 3600000)
  );

  const [draftDate, setDraftDate] = useState(date);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const descriptionReady = description.trim().length > 0;
  const addressReady = address.trim().length > 0;

  const timingReady =
    timing === 'urgent' ||
    (timing === 'scheduled' && date.getTime() > Date.now());

  const completed = [
    descriptionReady,
    photos.length > 0,
    service !== '',
    addressReady,
    timingReady,
  ].filter(Boolean).length;

  const canPublish = completed === 5;

  const addPhotos = async (camera: boolean) => {
  setShowPhotoOptions(false);
  Keyboard.dismiss();

  const remaining = 3 - photos.length;

  if (remaining <= 0) {
    Alert.alert(
      'Límite de fotografías',
      'Puedes agregar hasta tres fotos.'
    );
    return;
  }

  try {
    if (camera) {
      const permission =
        await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permiso necesario',
          'Activa el acceso a la cámara en los ajustes del iPhone.'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhotos(previous => [
          ...previous,
          ...result.assets.map(asset => asset.uri),
        ].slice(0, 3));
      }

    } else {
      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsMultipleSelection: true,
          selectionLimit: remaining,
          quality: 0.7,
        });

      if (!result.canceled) {
        setPhotos(previous => [
          ...previous,
          ...result.assets.map(asset => asset.uri),
        ].slice(0, 3));
      }
    }

  } catch (error) {
    console.error('Error de ImagePicker:', error);

    Alert.alert(
      'No se pudieron abrir las fotos',
      error instanceof Error
        ? error.message
        : String(error)
    );
  }
};

const openPhotoOptions = () => {
  Keyboard.dismiss();
  setShowPhotoOptions(true);
};

  const publishRequest = () => {

    if (!canPublish || timing === '') {
      return;
    }

    if (
      timing === 'scheduled' &&
      date.getTime() <= Date.now()
    ) {
      Alert.alert('Selecciona una fecha futura');
      return;
    }

    Keyboard.dismiss();

    onPublish({
      description: description.trim(),
      service,
      address: address.trim(),
      photos: [...photos],
      timing,
      date: timing === 'scheduled'
        ? date.getTime()
        : null,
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

        <View style={styles.header}>

          <Text style={styles.brand}>kinsu</Text>

          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}
          >

            <Text style={styles.label}>
              HOLA, {name.trim().split(' ')[0].toUpperCase()}
            </Text>

            <Text style={styles.title}>¿Qué se</Text>

            <Text style={styles.secondTitle}>
              <Text style={styles.italic}>descompuso</Text>?
            </Text>

            <View style={styles.row}>

              <View
                style={[
                  styles.tile,
                  styles.descriptionTile,
                  descriptionReady && styles.filledTile,
                ]}
              >

                <Text style={[
                  styles.label,
                  descriptionReady && styles.filledLabel,
                ]}>
                  ¿QUÉ PASÓ?
                </Text>

                <TextInput
                  style={[
                    styles.descriptionInput,
                    descriptionReady && styles.filledDescription,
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
                onPress={openPhotoOptions}
                onLongPress={() => setPhotos([])}
                activeOpacity={0.8}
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
                    size={105}
                    color="#8E8E8E"
                    style={styles.cameraIcon}
                  />

                )}

                <Text style={[
                  styles.label,
                  photos.length > 0 && { color: '#F2F2F2' },
                ]}>
                  FOTOS
                </Text>

                <Text style={[
                  styles.photoCounter,
                  photos.length > 0 && { color: '#F2F2F2' },
                ]}>
                  {photos.length}/3
                </Text>

              </TouchableOpacity>

            </View>

            <View style={styles.row}>

              <View style={[
                styles.tile,
                styles.serviceTile,
                service !== '' && styles.filledTile,
              ]}>

                <Text style={[
                  styles.label,
                  service !== '' && styles.filledLabel,
                ]}>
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

                      <Text style={[
                        styles.serviceText,
                        service === option && styles.selectedService,
                      ]}>
                        {option}
                      </Text>

                    </TouchableOpacity>

                  ))}

                </View>

              </View>

              <View style={[
                styles.tile,
                styles.addressTile,
                addressReady && styles.filledTile,
              ]}>

                <Text style={[
                  styles.label,
                  addressReady && styles.filledLabel,
                ]}>
                  DIRECCIÓN
                </Text>

                <TextInput
                  style={[
                    styles.addressInput,
                    addressReady && { color: '#050505' },
                  ]}
                  placeholder="Pon tu dirección"
                  placeholderTextColor="#A3A3A3"
                  multiline
                  maxLength={180}
                  value={address}
                  onChangeText={setAddress}
                />

                <View style={styles.addressPrivacy}>

                  <Ionicons
                    name="shield-checkmark-outline"
                    size={17}
                    color={addressReady ? '#050505' : '#8E8E8E'}
                  />

                  <Text style={styles.privacyText}>
                    Solo la ve quien elijas
                  </Text>

                </View>

              </View>

            </View>

            <View style={[
              styles.tile,
              styles.timingTile,
              timingReady && styles.filledTile,
            ]}>

              <Text style={[
                styles.label,
                timingReady && styles.filledLabel,
              ]}>
                ¿CUÁNDO?
              </Text>

              <View style={styles.timingOptions}>

                <TouchableOpacity
                  style={[
                    styles.timingButton,
                    timingReady && styles.lightTiming,
                    timing === 'urgent' && styles.activeTiming,
                  ]}
                  onPress={() => {
                    Keyboard.dismiss();
                    setTiming('urgent');
                  }}
                >

                  <Ionicons
                    name="flash-outline"
                    size={16}
                    color={timing === 'urgent' ? '#F2F2F2' : '#8E8E8E'}
                  />

                  <Text style={[
                    styles.timingText,
                    timing === 'urgent' && styles.activeTimingText,
                  ]}>
                    Urgente
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.timingButton,
                    timingReady && styles.lightTiming,
                    timing === 'scheduled' && styles.activeTiming,
                  ]}
                  onPress={() => {

                    Keyboard.dismiss();

                    setDraftDate(
                      date.getTime() > Date.now()
                        ? new Date(date)
                        : new Date(Date.now() + 3600000)
                    );

                    setShowDatePicker(true);
                  }}
                >

                  <Ionicons
                    name="calendar-outline"
                    size={16}
                    color={timing === 'scheduled' ? '#F2F2F2' : '#8E8E8E'}
                  />

                  <Text style={[
                    styles.timingText,
                    timing === 'scheduled' && styles.activeTimingText,
                  ]}>
                    Programar
                  </Text>

                </TouchableOpacity>

              </View>

              {timing === 'scheduled' && (
                <Text style={styles.selectedDate}>
                  {date.toLocaleString('es-MX')}
                </Text>
              )}

            </View>

            <TouchableOpacity
              style={[
                styles.publishButton,
                canPublish && styles.filledTile,
              ]}
              disabled={!canPublish}
              onPress={publishRequest}
              activeOpacity={0.8}
            >

              <Text style={[
                styles.publishText,
                canPublish && { color: '#050505' },
              ]}>
                Publicar solicitud
              </Text>

              <Text style={styles.label}>
                {canPublish ? 'LISTO' : `FALTAN ${5 - completed}`}
              </Text>

            </TouchableOpacity>

          </ScrollView>

        </KeyboardAvoidingView>

      </SafeAreaView>

      <BottomNav activeTab="home" onTab={onTab} />
      {showPhotoOptions && (
  <View style={styles.photoMenuOverlay}>

    <Pressable
      style={{ flex: 1 }}
      onPress={() => setShowPhotoOptions(false)}
    />

    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={styles.photoMenu}
    >

      <View style={styles.handle} />

      <Text style={styles.modalTitle}>
        Agregar fotografías
      </Text>

      <TouchableOpacity
        style={styles.photoOption}
        onPress={() => addPhotos(true)}
      >
        <Ionicons
          name="camera-outline"
          size={25}
          color="#F2F2F2"
        />

        <Text style={styles.photoOptionText}>
          Tomar fotografía
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.photoOption}
        onPress={() => addPhotos(false)}
      >
        <Ionicons
          name="images-outline"
          size={25}
          color="#F2F2F2"
        />

        <Text style={styles.photoOptionText}>
          Elegir de la galería
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => setShowPhotoOptions(false)}
      >
        <Text style={styles.modalSubtitle}>
          Cancelar
        </Text>
      </TouchableOpacity>

    </SafeAreaView>

  </View>
)}

      <Modal
        visible={showDatePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >

        <View style={styles.modalOverlay}>

          <Pressable
            style={{ flex: 1 }}
            onPress={() => setShowDatePicker(false)}
          />

          <SafeAreaView
            edges={['bottom', 'left', 'right']}
            style={styles.modalContent}
          >

            <View style={styles.handle} />

            <Text style={styles.modalTitle}>
              Programa tu servicio
            </Text>

            <Text style={styles.modalSubtitle}>
              Selecciona la fecha y hora
            </Text>

            <DateTimePicker
              value={draftDate}
              mode="datetime"
              display="spinner"
              minimumDate={new Date()}
              themeVariant="dark"
              locale="es-MX"
              onValueChange={(_, selectedDate) => {
                if (selectedDate) {
                  setDraftDate(selectedDate);
                }
              }}
            />

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={() => {

                if (draftDate.getTime() <= Date.now()) {
                  Alert.alert('Selecciona una fecha futura');
                  return;
                }

                setDate(draftDate);
                setTiming('scheduled');
                setShowDatePicker(false);
              }}
            >

              <Text style={styles.confirmText}>
                Confirmar fecha y hora
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowDatePicker(false)}
            >
              <Text style={styles.modalSubtitle}>
                Cancelar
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
  photoMenuOverlay: {
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  zIndex: 100,
  elevation: 100,
  backgroundColor: 'rgba(0,0,0,0.65)',
},

photoMenu: {
  backgroundColor: '#0F0F0F',
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  padding: 24,
},

photoOption: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 15,
  backgroundColor: '#2B2B2B',
  borderRadius: 8,
  padding: 18,
  marginTop: 15,
},

photoOptionText: {
  fontFamily: 'Inter_400Regular',
  fontSize: 16,
  color: '#F2F2F2',
},

  background: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    opacity: 0.6,
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: 12,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    marginTop: 8,
    marginBottom: 18,
  },

  brand: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 32,
    color: '#F2F2F2',
  },

  logo: {
    width: 50,
    height: 50,
  },

  content: {
    paddingBottom: 20,
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#8E8E8E',
  },

  filledLabel: {
    color: '#666666',
  },

  title: {
    fontFamily: 'Inter_500Medium',
    fontSize: 40,
    lineHeight: 52,
    color: '#F2F2F2',
    letterSpacing: -2,
    marginTop: 8,
  },

  secondTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 40,
    lineHeight: 61,
    color: '#F2F2F2',
    marginTop: -12,
    marginBottom: 20,
  },

  italic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 46,
  },

  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },

  tile: {
    backgroundColor: '#2B2B2B',
    borderColor: '#414141',
    borderWidth: 1,
    borderRadius: 7,
    padding: 15,
    minWidth: 0,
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
    fontSize: 22,
    color: '#F2F2F2',
    marginTop: 18,
    textAlignVertical: 'top',
  },

  filledDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 21,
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
    backgroundColor: 'rgba(0,0,0,0.20)',
  },

  photoCounter: {
    position: 'absolute',
    bottom: 10,
    left: 13,
    fontFamily: 'Inter_500Medium',
    fontSize: 38,
    letterSpacing: -2,
    color: '#A3A3A3',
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

  selectedService: {
    fontFamily: 'Inter_700Bold',
    color: '#050505',
  },

  addressTile: {
    flex: 2,
    minHeight: 128,
    padding: 15,
  },

  addressInput: {
    fontFamily: 'Inter_500Medium',
    fontSize: 21,
    letterSpacing: -0.6,
    color: '#F2F2F2',
    marginTop: 6,
    marginBottom: 5,
    minHeight: 48,
  },

  addressPrivacy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  privacyText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: '#777777',
  },

  timingTile: {
    padding: 18,
    marginBottom: 10,
  },

  timingOptions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },

  timingButton: {
    flex: 1,
    height: 38,
    borderWidth: 1,
    borderColor: '#8E8E8E',
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  lightTiming: {
    borderColor: '#050505',
  },

  activeTiming: {
    backgroundColor: '#050505',
    borderColor: '#050505',
  },

  timingText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#8E8E8E',
  },

  activeTimingText: {
    color: '#F2F2F2',
  },

  selectedDate: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#050505',
    textAlign: 'center',
    marginTop: 12,
  },

  publishButton: {
    height: 50,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#2B2B2B',
    backgroundColor: '#0F0F0F',
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  publishText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    color: '#A3A3A3',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },

  modalContent: {
    backgroundColor: '#0F0F0F',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },

  handle: {
    width: 45,
    height: 4,
    borderRadius: 5,
    backgroundColor: '#A3A3A3',
    alignSelf: 'center',
    marginBottom: 22,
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
    padding: 17,
    borderRadius: 7,
    backgroundColor: '#EDEDED',
    alignItems: 'center',
    marginTop: 15,
  },

  confirmText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
    color: '#050505',
  },

  cancelButton: {
    alignItems: 'center',
    padding: 12,
  },
});
