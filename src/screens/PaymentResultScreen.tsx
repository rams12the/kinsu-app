
import { useState, useEffect, useRef } from 'react';
import type { ComponentRef } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import type {
  RequestRecord,
  ServiceReview,
} from './serviceFlow';

type Props = {
  name: string;
  request: RequestRecord;
  onHome: () => void;
  onReview: (review: ServiceReview) => void;
  onReceiptBack?: () => void;
};

export default function PaymentResultScreen({
  name,
  request,
  onHome,
  onReview,
  onReceiptBack,
}: Props) {

  const [screen, setScreen] =
    useState<'receipt' | 'review'>('receipt');

  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');

  const [keyboardOpen, setKeyboardOpen] =
    useState(false);

const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {

    const show = Keyboard.addListener(
      'keyboardDidShow',
      () => {

        setKeyboardOpen(true);

        scrollRef.current?.scrollToEnd({
          animated: true,
        });

      }
    );

    const hide = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardOpen(false)
    );

    return () => {
      show.remove();
      hide.remove();
    };

  }, []);

  useEffect(() => {

    if (keyboardOpen && screen === 'review') {

      const frame = requestAnimationFrame(() => {

        scrollRef.current?.scrollToEnd({
          animated: true,
        });

      });

      return () => cancelAnimationFrame(frame);
    }

  }, [keyboardOpen, screen]);

  const technician = request.selected;

  if (!technician) {
    return null;
  }

  const firstName = technician.name.split(' ')[0];

  const customerName = name.trim().split(' ')[0];

  const total = technician.price.toLocaleString('es-MX');

  const paidDate = new Date(
    request.paidAt ??
    request.finishedAt ??
    request.createdAt
  );

  const paymentDate =
    paidDate.toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    }) +
    ', ' +
    paidDate.toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    });

  const digits = request.id
    .replace(/\D/g, '')
    .slice(-8)
    .padStart(8, '0');

  const folio =
    `KN-${digits.slice(0, 4)}-${digits.slice(4)}`;

  const ratingLabels = [
    'Sin calificar',
    'Muy mal',
    'Mal',
    'Regular',
    'Muy bien',
    'Excelente',
  ];

  const availableTags = [
    'Puntual',
    'Dejó todo limpio',
    'Explicó bien',
  ];

  const toggleTag = (tag: string) => {

    setTags(previous =>
      previous.includes(tag)
        ? previous.filter(item => item !== tag)
        : [...previous, tag]
    );

  };

  const sendReview = () => {

    if (rating === 0) {
      return;
    }

    Keyboard.dismiss();

    onReview({
      rating,
      tags,
      comment: comment.trim(),
    });

  };

  const details = [
    {
      label: 'FOLIO',
      value: folio,
    },
    {
      label: 'FECHA',
      value: paymentDate,
    },
    {
      label: 'MÉTODO',
      value: 'Efectivo',
    },
    {
      label: 'TÉCNICO',
      value: technician.name,
    },
  ];

  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/fondo.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
        keyboardVerticalOffset={0}
      >

        <SafeAreaView style={styles.safeArea}>

          <View style={styles.header}>

            <Text style={styles.brand}>
              Kinsu
            </Text>

            {screen === 'review' && (

              <TouchableOpacity
                onPress={() => {
                  Keyboard.dismiss();
                  onHome();
                }}
                hitSlop={10}
              >

                <Text style={styles.skipText}>
                  Omitir
                </Text>

              </TouchableOpacity>

            )}

          </View>

          <ScrollView
            ref={scrollRef}
            style={{ flex: 1 }}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={keyboardOpen}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="none"
            onLayout={() => {

              if (
                keyboardOpen &&
                screen === 'review'
              ) {

                scrollRef.current?.scrollToEnd({
                  animated: false,
                });

              }

            }}
          >

            {screen === 'receipt' ? (

              <>

                <View style={styles.successIcon}>

                  <Ionicons
                    name="checkbox-outline"
                    size={78}
                    color="#F2F2F2"
                  />

                </View>

                <Text style={styles.label}>
                  PAGO APROBADO
                </Text>

                <Text style={styles.paidTitle}>

                  ${total}

                  <Text style={styles.paidItalic}>
                    {' '}pagados.
                  </Text>

                </Text>

                <Text style={styles.thanks}>

                  Gracias {customerName}.
                  {' '}Tu servicio con {firstName}
                  {' '}quedó cerrado.

                </Text>

                <View style={styles.receiptCard}>

                  {details.map(detail => (

                    <View
                      key={detail.label}
                      style={styles.detailRow}
                    >

                      <Text style={styles.detailLabel}>
                        {detail.label}
                      </Text>

                      <Text style={styles.detailValue}>
                        {detail.value}
                      </Text>

                    </View>

                  ))}

                </View>

                {request.review && (

                  <View style={styles.savedReview}>

                    <Text style={styles.label}>
                      TU CALIFICACIÓN
                    </Text>

                    <View style={styles.savedStars}>

                      {[1, 2, 3, 4, 5].map(star => (

                        <Ionicons
                          key={star}
                          name={
                            star <= request.review!.rating
                              ? 'star'
                              : 'star-outline'
                          }
                          size={23}
                          color="#EDEDED"
                        />

                      ))}

                    </View>

                    {request.review.comment !== '' && (

                      <Text style={styles.thanks}>
                        {request.review.comment}
                      </Text>

                    )}

                  </View>

                )}

              </>

            ) : (

              <>

                <View style={styles.technicianPhoto} />

                <Text style={styles.opinionLabel}>
                  TU OPINIÓN - {
                    request.service.toUpperCase()
                  }
                </Text>

                <Text style={styles.reviewTitle}>
                  ¿Cómo te fue con
                </Text>

                <Text style={styles.reviewName}>

                  <Text style={styles.reviewItalic}>
                    {firstName}
                  </Text>

                  ?

                </Text>

                <View style={styles.ratingRow}>

                  <View style={styles.stars}>

                    {[1, 2, 3, 4, 5].map(star => (

                      <TouchableOpacity
                        key={star}
                        onPress={() => setRating(star)}
                        activeOpacity={0.7}
                        accessibilityLabel={
                          `Calificar con ${star} estrellas`
                        }
                      >

                        <Ionicons
                          name={
                            star <= rating
                              ? 'star'
                              : 'star-outline'
                          }
                          color="#EDEDED"
                          size={33}
                        />

                      </TouchableOpacity>

                    ))}

                  </View>

                  <Text
                    style={styles.ratingDescription}
                    adjustsFontSizeToFit
                    numberOfLines={1}
                  >
                    {ratingLabels[rating]}
                  </Text>

                </View>

                <Text style={styles.tagsTitle}>
                  LO QUE MÁS TE GUSTÓ
                </Text>

                <View style={styles.tags}>

                  {availableTags.map(tag => {

                    const selected = tags.includes(tag);

                    return (
                      <TouchableOpacity
                        key={tag}
                        onPress={() => toggleTag(tag)}
                        activeOpacity={0.8}
                        style={[
                          styles.tag,
                          selected && styles.selectedTag,
                        ]}
                      >

                        <Text style={[
                          styles.tagText,
                          selected && styles.selectedTagText,
                        ]}>
                          {tag}
                        </Text>

                      </TouchableOpacity>
                    );

                  })}

                </View>

                <View style={styles.commentCard}>

                  <Text style={styles.label}>
                    COMENTARIO (OPCIONAL)
                  </Text>

                  <TextInput
                    style={styles.commentInput}
                    placeholder={
                      `Cuéntale a otros clientes ` +
                      `cómo trabajó ${firstName}`
                    }
                    placeholderTextColor="#8E8E8E"
                    multiline
                    scrollEnabled
                    maxLength={500}
                    value={comment}
                    onChangeText={setComment}
                    textAlignVertical="top"
                    keyboardType="default"
                    keyboardAppearance="dark"
                    autoCorrect={true}
                    autoCapitalize="sentences"
                    onFocus={() => {

                      setKeyboardOpen(true);

                      scrollRef.current?.scrollToEnd({
                        animated: true,
                      });

                    }}
                    onBlur={() => {
                      setKeyboardOpen(false);
                    }}
                  />

                  {keyboardOpen && (

                    <TouchableOpacity
                      onPress={() => {

                        Keyboard.dismiss();
                        setKeyboardOpen(false);

                      }}
                      style={styles.keyboardDone}
                      activeOpacity={0.7}
                    >

                      <Text style={styles.keyboardDoneText}>
                        Listo
                      </Text>

                      <Ionicons
                        name="checkmark"
                        size={20}
                        color="#F2F2F2"
                      />

                    </TouchableOpacity>

                  )}

                </View>

              </>

            )}

          </ScrollView>

          {!(screen === 'review' && keyboardOpen) && (

            <View style={styles.footer}>

              {screen === 'receipt' ? (

                <>

                  {!request.review && (

                    <TouchableOpacity
                      style={styles.mainButton}
                      onPress={() => {
                        setScreen('review');

                        requestAnimationFrame(() => {
                          scrollRef.current?.scrollTo({
                            y: 0,
                            animated: false,
                          });
                        });
                      }}
                      activeOpacity={0.8}
                    >

                      <Text style={styles.buttonText}>
                        Calificar a {firstName}
                      </Text>

                      <Ionicons
                        name="arrow-forward"
                        size={27}
                        color="#050505"
                      />

                    </TouchableOpacity>

                  )}

                  <TouchableOpacity
                    style={styles.homeButton}
                    onPress={onReceiptBack ?? onHome}
                    activeOpacity={0.7}
                  >

                    <Text style={styles.homeText}>
                      {onReceiptBack
                        ? 'Volver a Actividad'
                        : 'Volver al inicio'}
                    </Text>

                  </TouchableOpacity>

                </>

              ) : (

                <TouchableOpacity
                  style={[
                    styles.mainButton,
                    rating === 0 && styles.disabledButton,
                  ]}
                  disabled={rating === 0}
                  onPress={sendReview}
                  activeOpacity={0.8}
                >

                  <Text style={[
                    styles.buttonText,
                    rating === 0 && styles.disabledText,
                  ]}>
                    Enviar calificación
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={27}
                    color={
                      rating === 0
                        ? '#8E8E8E'
                        : '#050505'
                    }
                  />

                </TouchableOpacity>

              )}

            </View>

          )}

        </SafeAreaView>

      </KeyboardAvoidingView>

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
    paddingHorizontal: 8,
  },

  brand: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 34,
    lineHeight: 46,
    color: '#F2F2F2',
  },

  skipText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 17,
    color: '#F2F2F2',
  },

  content: {
    paddingHorizontal: 5,
    paddingBottom: 25,
  },

  successIcon: {
    marginTop: 12,
    marginBottom: 18,
    paddingLeft: 5,
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 1,
    color: '#8E8E8E',
  },

  paidTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 57,
    lineHeight: 76,
    letterSpacing: -3,
    color: '#F2F2F2',
    marginTop: 14,
    marginBottom: 10,
  },

  paidItalic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 42,
    letterSpacing: 0,
  },

  thanks: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#F2F2F2',
  },

  receiptCard: {
    backgroundColor: '#2B2B2B',
    borderWidth: 1,
    borderColor: '#8E8E8E',
    borderRadius: 11,
    padding: 19,
    marginTop: 24,
    gap: 15,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },

  detailLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    letterSpacing: 0.9,
    color: '#F2F2F2',
  },

  detailValue: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    letterSpacing: 0.6,
    color: '#F2F2F2',
    textAlign: 'right',
  },

  technicianPhoto: {
    width: 77,
    height: 77,
    borderRadius: 11,
    backgroundColor: '#D8D8D8',
    marginBottom: 18,
  },

  opinionLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#F2F2F2',
    marginBottom: 20,
  },

  reviewTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 37,
    letterSpacing: -1.8,
    lineHeight: 46,
    color: '#F2F2F2',
  },

  reviewName: {
    fontFamily: 'Inter_500Medium',
    fontSize: 42,
    lineHeight: 58,
    color: '#F2F2F2',
  },

  reviewItalic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 47,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 14,
    marginBottom: 28,
  },

  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  ratingDescription: {
    flex: 1,
    textAlign: 'right',
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 29,
    lineHeight: 40,
    color: '#F2F2F2',
  },

  tagsTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 1,
    color: '#F2F2F2',
    marginBottom: 12,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  tag: {
    backgroundColor: '#2B2B2B',
    borderWidth: 1,
    borderColor: '#EDEDED',
    borderRadius: 11,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  selectedTag: {
    backgroundColor: '#D8D8D8',
    borderColor: '#D8D8D8',
  },

  tagText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.5,
    color: '#F2F2F2',
  },

  selectedTagText: {
    color: '#050505',
  },

  commentCard: {
    backgroundColor: '#2B2B2B',
    borderRadius: 8,
    padding: 15,
    minHeight: 170,
    marginTop: 38,
  },

  commentInput: {
    fontFamily: 'Inter_500Medium',
    fontSize: 20,
    lineHeight: 26,
    color: '#F2F2F2',
    marginTop: 25,
    height: 110,
    paddingTop: 0,
  },

  keyboardDone: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginTop: 5,
  },

  keyboardDoneText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    color: '#F2F2F2',
  },

  savedReview: {
    marginTop: 25,
    gap: 12,
  },

  savedStars: {
    flexDirection: 'row',
    gap: 5,
  },

  footer: {
    paddingTop: 12,
    paddingBottom: 8,
  },

  mainButton: {
    backgroundColor: '#EDEDED',
    borderRadius: 8,
    minHeight: 58,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  buttonText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 19,
    color: '#050505',
  },

  disabledButton: {
    backgroundColor: '#2B2B2B',
  },

  disabledText: {
    color: '#8E8E8E',
  },

  homeButton: {
    paddingVertical: 17,
    alignItems: 'center',
  },

  homeText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    color: '#8E8E8E',
  },

});
