
import { useState } from 'react';
import type { ReactNode } from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNav from './componentes/BottomNav';
import type { Tab } from './componentes/BottomNav';

import {
  getOffers,
  getOfferExpiry,
  formatDay,
  formatTime,
  statusLabel,
} from './serviceFlow';

import type {
  RequestRecord,
  Technician,
} from './serviceFlow';

export type { ServiceRequest } from './serviceFlow';

type FrameProps = {
  children: ReactNode;
  onBack?: () => void;
  onTab: (tab: Tab) => void;
  activeTab?: Tab;
  showNav?: boolean;
  headerRight?: ReactNode;
  footer?: ReactNode;
};

export function FlowFrame({
  children,
  onBack,
  onTab,
  activeTab = 'home',
  showNav = true,
  headerRight,
  footer,
}: FrameProps) {

  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/fondo.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <SafeAreaView
        style={styles.safeArea}
        edges={
          showNav
            ? ['top', 'left', 'right']
            : ['top', 'bottom', 'left', 'right']
        }
      >

        <View style={styles.header}>

          {onBack ? (
            <TouchableOpacity
              onPress={onBack}
              hitSlop={12}
              accessibilityLabel="Regresar"
            >
              <Ionicons
                name="arrow-back"
                size={27}
                color="#F2F2F2"
              />
            </TouchableOpacity>
          ) : (
            <Text style={styles.brand}>kinsu</Text>
          )}

          {headerRight ?? (
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          )}

        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>

        {footer && (
          <View style={{ paddingVertical: 12 }}>
            {footer}
          </View>
        )}

      </SafeAreaView>

      {showNav && (
        <BottomNav
          activeTab={activeTab}
          onTab={onTab}
        />
      )}

    </View>
  );
}

export function FlowHeading({
  label,
  title,
  italic,
  subtitle,
}: {
  label: string;
  title: string;
  italic: string;
  subtitle?: string;
}) {

  return (
    <View style={styles.heading}>

      <Text style={styles.label}>{label}</Text>

      <Text style={styles.title}>
        {title}
        <Text style={styles.italic}>{italic}</Text>
      </Text>

      {subtitle && (
        <Text style={styles.subtitle}>{subtitle}</Text>
      )}

    </View>
  );
}

export function Progress({
  step,
  dark = false,
}: {
  step: number;
  dark?: boolean;
}) {

  return (
    <View style={styles.progress}>

      {[1, 2, 3, 4].map(index => (
        <View
          key={index}
          style={[
            styles.progressBar,
            {
              backgroundColor: index <= step
                ? dark ? '#F2F2F2' : '#050505'
                : dark ? '#414141' : '#A3A3A3',
            },
          ]}
        />
      ))}

    </View>
  );
}

export function FlowButton({
  label,
  onPress,
  light = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  light?: boolean;
  disabled?: boolean;
}) {

  const color = light ? '#050505' : '#F2F2F2';

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.button,
        light && styles.lightButton,
        disabled && { opacity: 0.4 },
      ]}
    >

      <Text style={[styles.buttonText, { color }]}>
        {label}
      </Text>

      {!disabled && (
        <Ionicons
          name="arrow-forward"
          size={22}
          color={color}
        />
      )}

    </TouchableOpacity>
  );
}

function greeting(name: string) {
  return `HOLA, ${name.trim().split(' ')[0].toUpperCase()}`;
}

type DashboardProps = {
  name: string;
  records: RequestRecord[];
  now: number;
  onNew: () => void;
  onOpen: (id: string) => void;
  onTab: (tab: Tab) => void;
};

export function DashboardScreen({
  name,
  records,
  now,
  onNew,
  onOpen,
  onTab,
}: DashboardProps) {

  const latest = records.find(record =>
    record.status !== 'paid' &&
    record.status !== 'cancelled'
  );

  const hasOffers = latest
    ? getOffers(latest, now).length > 0
    : false;

  const waitingAgain = latest
    ? latest.status === 'open' &&
      now >= getOfferExpiry(latest)
    : false;

  const title = !latest
    ? 'Todo en '
    : latest.status !== 'open'
      ? 'Tu '
      : waitingAgain
        ? 'Servicio '
        : hasOffers
          ? 'Elige tu\n'
          : 'Esperando\n';

  const italic = !latest
    ? 'orden.'
    : latest.status !== 'open'
      ? 'servicio.'
      : waitingAgain
        ? 'activo.'
        : hasOffers
          ? 'oferta.'
          : 'ofertas.';

  return (
    <FlowFrame onTab={onTab}>

      <FlowHeading
        label={greeting(name)}
        title={title}
        italic={italic}
      />

      {records.map(request => {

        const offers = getOffers(request, now);
        const status = statusLabel(request, now);

        const closed =
          request.status === 'finished' ||
          request.status === 'paid' ||
          request.status === 'cancelled';

        const step = request.status === 'open'
          ? offers.length > 0 ? 2 : 1
          : request.status === 'scheduled'
            ? 3
            : request.status === 'cancelled'
              ? 0
              : 4;

        return (
          <View
            key={request.id}
            style={[
              styles.requestCard,
              closed && {
                backgroundColor: '#2B2B2B',
              },
            ]}
          >

            <View style={styles.statusRow}>

              <View style={[
                styles.dot,
                closed && {
                  backgroundColor: '#A3A3A3',
                },
              ]} />

              <Text style={[
                styles.darkLabel,
                closed && { color: '#A3A3A3' },
              ]}>
                {status.toUpperCase()}
              </Text>

            </View>

            <Text style={[
              styles.requestDescription,
              closed && { color: '#F2F2F2' },
            ]}>
              {request.description}
            </Text>

            <Progress step={step} dark={closed} />

            <Text style={[
              styles.requestStatus,
              closed && { color: '#A3A3A3' },
            ]}>
              {offers.length > 0
                ? `${offers.length} ofertas recibidas`
                : request.status === 'open'
                  ? 'En espera de ofertas'
                  : status}
            </Text>

            {request.status !== 'cancelled' && (

              <View style={styles.requestFooter}>

                {offers.length > 0 && (
                  <View style={styles.avatars}>

                    {offers.map((offer, index) => (
                      <View
                        key={offer.id}
                        style={[
                          styles.avatar,
                          index > 0 && {
                            marginLeft: -9,
                          },
                        ]}
                      />
                    ))}

                  </View>
                )}

                <View style={styles.requestAction}>

                  <FlowButton
                    label={
                      request.status === 'finished'
                        ? 'Ver cobro'
                        : request.status === 'paid'
                          ? 'Ver detalles'
                          : request.status !== 'open'
                            ? 'Ver servicio'
                            : offers.length > 0
                              ? 'Ver ofertas'
                              : 'Ver solicitud'
                    }
                    onPress={() => onOpen(request.id)}
                  />

                </View>

              </View>

            )}

          </View>
        );
      })}

      <TouchableOpacity
        style={styles.newRequest}
        activeOpacity={0.8}
        onPress={onNew}
      >

        <Text style={styles.label}>NUEVA</Text>

        <Ionicons
          name="add"
          size={126}
          color="#414141"
          style={styles.plus}
        />

        <Text style={styles.newTitle}>
          Otro problema
        </Text>

      </TouchableOpacity>

    </FlowFrame>
  );
}

export function ActivityScreen({
  name,
  records,
  now,
  onOpen,
  onNew,
  onTab,
}: DashboardProps) {

  return (
    <FlowFrame
      activeTab="activity"
      onTab={onTab}
    >

      <FlowHeading
        label={greeting(name)}
        title="Tu "
        italic="actividad."
      />

      {records.length === 0 ? (

        <Text style={styles.subtitle}>
          Todavía no tienes solicitudes.
        </Text>

      ) : (

        records.map(request => (
          <TouchableOpacity
            key={request.id}
            style={styles.activityCard}
            onPress={() => onOpen(request.id)}
          >

            <Text style={styles.label}>
              {statusLabel(request, now).toUpperCase()}
            </Text>

            <Text style={styles.activityTitle}>
              {request.service}
            </Text>

            <Text style={styles.subtitle}>
              {request.description}
            </Text>

            {request.selected && (
              <Text style={styles.activityTitle}>
                ${request.selected.price}
              </Text>
            )}

          </TouchableOpacity>
        ))

      )}

      <FlowButton
        label="Nueva solicitud"
        light
        onPress={onNew}
      />

    </FlowFrame>
  );
}

type OffersProps = {
  name: string;
  request: RequestRecord;
  now: number;
  onBack: () => void;
  onAccept: (technician: Technician) => void;
  onTab: (tab: Tab) => void;
};

export default function OffersScreen({
  name,
  request,
  now,
  onBack,
  onAccept,
  onTab,
}: OffersProps) {

  const [selected, setSelected] =
    useState<Technician | null>(null);

  const offers = getOffers(request, now);

  const expired = now >= getOfferExpiry(request);

  const seconds = Math.max(
    0,
    Math.ceil((getOfferExpiry(request) - now) / 1000)
  );

  const selectedOffer = selected
    ? offers.find(offer => offer.id === selected.id)
    : undefined;

  return (
    <>

      <FlowFrame
        onBack={onBack}
        onTab={onTab}
      >

        <FlowHeading
          label={greeting(name)}
          title="Elige a tu "
          italic="técnico."
          subtitle={
  offers.length > 0
    ? `Tienes ${offers.length} ofertas disponibles`
    : expired
      ? 'En espera de ofertas'
      : 'No tienes ofertas disponibles'
}
        />

        {offers.map(technician => {

  const best =
    technician.price === Math.min(
      ...offers.map(offer => offer.price)
    );

  const highlighted =
    selectedOffer?.id === technician.id;

  const color = highlighted
    ? '#050505'
    : '#F2F2F2';

  return (
    <TouchableOpacity
      key={technician.id}
      style={[
        styles.technicianCard,
        highlighted && styles.bestCard,
      ]}
      onPress={() => setSelected(technician)}
      activeOpacity={0.8}
    >

      {best && (
        <Text style={[
          styles.darkLabel,
          !highlighted && { color: '#A3A3A3' },
        ]}>
          MEJOR PRECIO
        </Text>
      )}

              <View style={styles.technicianRow}>

                <View style={[
            styles.photoPlaceholder,
  {
    backgroundColor: highlighted
      ? '#2B2B2B'
      : '#414141',
  },
]} />

                <View style={styles.technicianInfo}>

                  <Text style={[
                    styles.technicianName,
                    { color },
                  ]}>
                    {technician.name}
                  </Text>

                  <Text style={styles.technicianMeta}>
                    ★ {technician.rating}
                    {'  '}
                    {technician.reviews} trabajos
                  </Text>

                  <Text style={styles.technicianMeta}>
                    {formatDay(technician.arrival)}
                    {', '}
                    {formatTime(technician.arrival)}
                  </Text>

                </View>

                <View style={styles.priceBlock}>

                  <Text style={[styles.price, { color }]}>
                    ${technician.price}
                  </Text>

                  <Text style={styles.label}>MXN</Text>

                </View>

              </View>

            </TouchableOpacity>
          );
        })}

        {offers.length > 0 && (
          <View style={styles.expiryRow}>

            <Text style={styles.label}>
              PUEDEN LLEGAR MÁS OFERTAS
            </Text>

            <Text style={styles.label}>
              EXPIRA EN {seconds} S
            </Text>

          </View>
        )}

      </FlowFrame>

      <Modal
        visible={!!selectedOffer}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >

        <View style={styles.modalOverlay}>

          <Pressable
            style={{ flex: 1 }}
            onPress={() => setSelected(null)}
          />

          {selectedOffer && (

            <SafeAreaView
              edges={['bottom', 'left', 'right']}
              style={styles.sheet}
            >

              <View style={styles.handle} />

              <View style={styles.sheetHeader}>

                <View style={styles.largeAvatar} />

                <View style={{ flex: 1 }}>

                  <Text style={styles.label}>
                    OFERTA DE
                  </Text>

                  <Text style={styles.sheetName}>
                    {selectedOffer.name}
                  </Text>

                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color="#F2F2F2"
                  />

                </View>

              </View>

              <View style={styles.metrics}>

                <View style={styles.metric}>
                  <Text style={styles.label}>PRECIO</Text>

                  <Text style={styles.metricValue}>
                    ${selectedOffer.price}
                  </Text>
                </View>

                <View style={styles.metric}>

                  <Text style={styles.label}>
                    {formatDay(selectedOffer.arrival).toUpperCase()}
                  </Text>

                  <Text
                    style={styles.metricValue}
                    adjustsFontSizeToFit
                    numberOfLines={1}
                  >
                    {formatTime(selectedOffer.arrival)}
                  </Text>

                </View>

                <View style={styles.metric}>
                  <Text style={styles.label}>
                    {selectedOffer.reviews} RESEÑAS
                  </Text>

                  <Text style={styles.metricValue}>
                    ★ {selectedOffer.rating}
                  </Text>
                </View>

              </View>

              <FlowButton
                light
                label="Aceptar oferta"
                onPress={() => {
                  const technician = selectedOffer;
                  setSelected(null);
                  onAccept(technician);
                }}
              />

            </SafeAreaView>

          )}

        </View>

      </Modal>

    </>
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
    paddingBottom: 24,
  },

  heading: {
    paddingHorizontal: 3,
    marginBottom: 28,
  },

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#8E8E8E',
  },

  darkLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#666666',
  },

  title: {
    fontFamily: 'Inter_500Medium',
    fontSize: 39,
    lineHeight: 53,
    letterSpacing: -1.6,
    color: '#F2F2F2',
    marginTop: 13,
  },

  italic: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 43,
    letterSpacing: 0,
  },

  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#A3A3A3',
    marginTop: 7,
  },

  progress: {
    flexDirection: 'row',
    gap: 14,
    marginVertical: 14,
  },

  progressBar: {
    flex: 1,
    height: 3,
    borderRadius: 3,
  },

  button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#0F0F0F',
    borderColor: '#2B2B2B',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
    minHeight: 48,
  },

  lightButton: {
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
  },

  buttonText: {
    flexShrink: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },

  requestCard: {
    backgroundColor: '#EDEDED',
    borderRadius: 8,
    minHeight: 196,
    padding: 15,
    marginBottom: 10,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 15,
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#050505',
  },

  requestDescription: {
    fontFamily: 'Inter_400Regular',
    color: '#050505',
    fontSize: 15,
    lineHeight: 21,
  },

  requestStatus: {
    fontFamily: 'Inter_400Regular',
    color: '#050505',
    fontSize: 11,
    letterSpacing: 0.6,
    marginBottom: 10,
  },

  requestFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 'auto',
  },

  requestAction: {
    minWidth: 150,
    maxWidth: '72%',
  },

  avatars: {
    flexDirection: 'row',
    marginRight: 'auto',
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#2B2B2B',
    borderWidth: 2,
    borderColor: '#EDEDED',
  },

  newRequest: {
    minHeight: 196,
    borderRadius: 8,
    backgroundColor: '#2B2B2B',
    borderColor: '#414141',
    borderWidth: 1,
    padding: 18,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },

  plus: {
    position: 'absolute',
    right: -12,
    top: -20,
  },

  newTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 25,
    color: '#F2F2F2',
  },

  activityCard: {
    backgroundColor: '#2B2B2B',
    borderRadius: 8,
    padding: 18,
    marginBottom: 12,
  },

  activityTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 20,
    color: '#F2F2F2',
    marginTop: 8,
  },

  technicianCard: {
    backgroundColor: '#2B2B2B',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
  },

  bestCard: {
    backgroundColor: '#EDEDED',
    paddingVertical: 20,
  },

  technicianRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },

  photoPlaceholder: {
    width: 65,
    height: 65,
    borderRadius: 4,
    backgroundColor: '#2B2B2B',
  },

  technicianInfo: {
    flex: 1,
    minWidth: 0,
  },

  technicianName: {
    fontFamily: 'Inter_500Medium',
    fontSize: 19,
    letterSpacing: -0.5,
  },

  technicianMeta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#8E8E8E',
    marginTop: 5,
  },

  priceBlock: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'stretch',
  },

  price: {
    fontFamily: 'Inter_500Medium',
    fontSize: 22,
    letterSpacing: -0.8,
  },

  expiryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },

  sheet: {
    backgroundColor: '#0F0F0F',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 35,
    minHeight: 350,
  },

  handle: {
    width: 48,
    height: 4,
    borderRadius: 5,
    backgroundColor: '#A3A3A3',
    alignSelf: 'center',
    marginBottom: 25,
  },

  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    marginBottom: 24,
  },

  largeAvatar: {
    width: 88,
    height: 88,
    backgroundColor: '#2B2B2B',
    borderRadius: 9,
  },

  sheetName: {
    fontFamily: 'Inter_500Medium',
    fontSize: 27,
    color: '#F2F2F2',
    marginVertical: 4,
  },

  metrics: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },

  metric: {
    flex: 1,
    minWidth: 0,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#202020',
  },

  metricValue: {
    fontFamily: 'Inter_500Medium',
    fontSize: 23,
    color: '#F2F2F2',
    marginTop: 12,
  },
});
