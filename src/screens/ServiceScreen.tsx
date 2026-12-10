
import { useState } from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  FlowFrame,
  FlowHeading,
  FlowButton,
  Progress,
} from './OffersScreen';

import {
  formatDay,
  formatTime,
  formatWeekday,
} from './serviceFlow';

import type { RequestRecord } from './serviceFlow';
import type { Tab } from './componentes/BottomNav';

type Props = {
  request: RequestRecord;
  now: number;
  cashScreen: boolean;
  onBack: () => void;
  onTab: (tab: Tab) => void;
  onCancel: () => void;
  onCash: () => void;
  onPaid: () => void;
};

export default function ServiceScreen({
  request,
  now,
  cashScreen,
  onBack,
  onTab,
  onCancel,
  onCash,
  onPaid,
}: Props) {

  const [cashSelected, setCashSelected] =
    useState(false);

  const technician = request.selected;

  if (!technician) {
    return (
      <FlowFrame onBack={onBack} onTab={onTab}>
        <Text style={styles.text}>
          No hay un técnico seleccionado.
        </Text>
      </FlowFrame>
    );
  }

  const firstName = technician.name.split(' ')[0];

  const total = technician.price;

  const money = total.toLocaleString('es-MX');

  const elapsed = Math.max(
    0,
    Math.floor(
      (
        (request.finishedAt ?? now) -
        (request.startedAt ?? now)
      ) / 60000
    )
  );

  const role =
    request.service === 'Plomería'
      ? 'Plomero verificado'
      : 'Electricista verificado';

  const callTechnician = () => {
    Alert.alert(
      'Contactar a ' + firstName,
      'La llamada todavía es de demostración.'
    );
  };

  const cancelService = () => {
    Alert.alert(
      'Cancelar servicio',
      '¿Estás seguro de cancelar el servicio?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Sí, cancelar',
          style: 'destructive',
          onPress: onCancel,
        },
      ]
    );
  };

  if (cashScreen && request.status === 'finished') {

    return (
      <FlowFrame
        onBack={onBack}
        onTab={onTab}
        showNav={false}
        footer={
          <FlowButton
            light
            label="Confirmar pago"
            onPress={() => {
              Alert.alert(
                'Confirmar pago',
                '¿Ya entregaste el efectivo al técnico?',
                [
                  {
                    text: 'Todavía no',
                    style: 'cancel',
                  },
                  {
                    text: 'Sí, ya pagué',
                    onPress: onPaid,
                  },
                ]
              );
            }}
          />
        }
      >

        <FlowHeading
          label="POR PAGAR"
          title="Pago en "
          italic="efectivo."
          subtitle="Entrega el importe acordado al profesional."
        />

        <View style={styles.paymentCard}>

          <Text style={styles.darkLabel}>
            TOTAL A PAGAR
          </Text>

          <Text style={styles.darkAmount}>
            ${money}
          </Text>

          <Text style={styles.darkText}>
            MXN
          </Text>

        </View>

        <Text style={styles.noticeText}>
          Confirma únicamente cuando hayas entregado
          el efectivo.
        </Text>

      </FlowFrame>
    );
  }

  if (request.status === 'paid') {

    return (
      <FlowFrame
        onBack={onBack}
        onTab={onTab}
        footer={
          <FlowButton
            light
            label="Regresar a Inicio"
            onPress={() => onTab('home')}
          />
        }
      >

        <FlowHeading
          label="PAGADO"
          title="Todo quedó "
          italic="arreglado."
          subtitle="Tu servicio ha finalizado."
        />

        <View style={styles.paymentCard}>

          <Ionicons
            name="checkmark-circle-outline"
            size={48}
            color="#050505"
          />

          <Text style={styles.darkAmount}>
            ${money}
          </Text>

          <Text style={styles.darkText}>
            Pago en efectivo confirmado
          </Text>

          <Text style={styles.darkText}>
            {technician.name}
          </Text>

        </View>

      </FlowFrame>
    );
  }

  if (request.status === 'finished') {

    return (
      <FlowFrame
        onBack={onBack}
        onTab={onTab}
        showNav={false}
        footer={
          <FlowButton
            light
            disabled={!cashSelected}
            label={`Pagar $${money}`}
            onPress={onCash}
          />
        }
      >

        <FlowHeading
          label="TRABAJO TERMINADO"
          title="Todo "
          italic="listo."
          subtitle={
            `Revisa lo que hizo ${firstName} ` +
            'y paga para cerrar el servicio.'
          }
        />

        <View style={styles.notesCard}>

          <View style={styles.notesHeader}>

            <View style={styles.notesAvatar} />

            <Text style={styles.label}>
              NOTAS DE {firstName.toUpperCase()}
            </Text>

          </View>

          <Text style={styles.notesText}>
            Se realizó la reparación solicitada.
            Revisa que todo funcione correctamente.
          </Text>

        </View>

        <View style={styles.breakdown}>

          <View style={styles.costRow}>

            <Text style={styles.costLabel}>
              Mano de obra
            </Text>

            <Text style={styles.costValue}>
              ${total.toFixed(2)}
            </Text>

          </View>

          <View style={styles.costRow}>

            <Text style={styles.costLabel}>
              Materiales adicionales
            </Text>

            <Text style={styles.costValue}>
              $0.00
            </Text>

          </View>

          <View style={styles.darkDivider} />

          <View style={styles.totalRow}>

            <Text style={styles.label}>
              TOTAL A PAGAR
            </Text>

            <View style={styles.totalAmount}>

              <Text style={styles.bigTotal}>
                ${money}
              </Text>

              <Text style={styles.currency}>
                MXN
              </Text>

            </View>

          </View>

        </View>

        <Text style={styles.methodLabel}>
          Método de pago
        </Text>

        <View style={styles.paymentMethods}>

          <TouchableOpacity
            disabled
            style={[
              styles.methodCard,
              styles.unavailableMethod,
            ]}
          >

            <View style={styles.methodHeader}>

              <Ionicons
                name="card-outline"
                color="#8E8E8E"
                size={24}
              />

              <Ionicons
                name="ellipse-outline"
                color="#8E8E8E"
                size={20}
              />

            </View>

            <Text style={styles.methodTitle}>
              Tarjeta
            </Text>

            <Text style={styles.methodSubtitle}>
              No disponible
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setCashSelected(true)}
            style={[
              styles.methodCard,
              cashSelected && styles.selectedMethod,
            ]}
          >

            <View style={styles.methodHeader}>

              <Ionicons
                name="cash-outline"
                size={24}
                color={
                  cashSelected
                    ? '#050505'
                    : '#A3A3A3'
                }
              />

              <Ionicons
                name={
                  cashSelected
                    ? 'radio-button-on'
                    : 'ellipse-outline'
                }
                size={20}
                color={
                  cashSelected
                    ? '#050505'
                    : '#A3A3A3'
                }
              />

            </View>

            <Text style={[
              styles.methodTitle,
              cashSelected && { color: '#050505' },
            ]}>
              Efectivo
            </Text>

            <Text style={[
              styles.methodSubtitle,
              cashSelected && { color: '#666666' },
            ]}>
              {cashSelected
                ? 'Seleccionado'
                : 'Paga al técnico'}
            </Text>

          </TouchableOpacity>

        </View>

      </FlowFrame>
    );
  }

  const scheduled = request.status === 'scheduled';

  return (
    <FlowFrame
      onBack={onBack}
      onTab={onTab}
      showNav={scheduled}
      footer={

        scheduled ? (

          <TouchableOpacity
            style={styles.outlineButton}
            onPress={cancelService}
          >
            <Text style={styles.text}>
              Cancelar servicio
            </Text>
          </TouchableOpacity>

        ) : (

          <View style={styles.outlineButton}>
            <Text style={styles.noticeText}>
              Ya no se puede cancelar, el trabajo empezó
            </Text>
          </View>

        )
      }
    >

      <FlowHeading
        label={scheduled ? 'AGENDADO' : 'EN PROCESO'}
        title={
          scheduled
            ? `${firstName} llega el `
            : `${firstName} está `
        }
        italic={
          scheduled
            ? formatWeekday(technician.arrival)
            : 'trabajando.'
        }
        subtitle={
          scheduled
            ? `${formatDay(technician.arrival)} - entre ${
                formatTime(technician.arrival)
              } y ${
                formatTime(technician.arrival + 1800000)
              }.`
            : `Empezó a las ${
                formatTime(request.startedAt ?? now)
              }.`
        }
      />

      <Progress
        step={scheduled ? 3 : 4}
        dark
      />

      <View style={styles.contactCard}>

        <View style={styles.contactRow}>

          <View style={styles.avatar} />

          <View style={styles.contactInfo}>

            <Text style={styles.technicianName}>
              {technician.name}
            </Text>

            <Text style={styles.darkText}>
              ★ {technician.rating} · {role}
            </Text>

          </View>

          <TouchableOpacity
            onPress={callTechnician}
            hitSlop={10}
            accessibilityLabel="Llamar al técnico"
          >

            <Ionicons
              name="call"
              size={30}
              color="#050505"
            />

          </TouchableOpacity>

        </View>

        <View style={styles.divider} />

        <View style={styles.phoneRow}>

          <Text style={styles.darkLabel}>
            TELÉFONO
          </Text>

          <TouchableOpacity onPress={callTechnician}>
            <Text style={styles.phone}>
              999 XXX XXXX
            </Text>
          </TouchableOpacity>

        </View>

      </View>

      <View style={styles.grid}>

        <View style={styles.tile}>

          <Text style={styles.label}>
            {scheduled ? 'DIRECCIÓN' : 'TIEMPO'}
          </Text>

          {scheduled ? (

            <Text style={styles.address}>
              {request.address}
            </Text>

          ) : (

            <Text style={styles.amount}>
              {elapsed < 1
                ? `${Math.max(
                    0,
                    Math.floor(
                      (now - (request.startedAt ?? now))
                      / 1000
                    )
                  )} seg`
                : `${elapsed} min`}
            </Text>

          )}

        </View>

        <View style={styles.tile}>

          <Text style={styles.label}>
            PRECIO ACORDADO
          </Text>

          <Text style={styles.amount}>
            ${money}
          </Text>

          <Text style={styles.label}>
            Pagas al terminar
          </Text>

        </View>

      </View>

      <View style={styles.published}>

        {request.photos.length > 0 ? (

          <Image
            source={{ uri: request.photos[0] }}
            style={styles.requestPhoto}
            resizeMode="cover"
          />

        ) : (

          <View style={styles.requestPhoto} />

        )}

        <View style={{ flex: 1 }}>

          <Text style={styles.label}>
            LO QUE PUBLICASTE
          </Text>

          <Text style={styles.publishedText}>
            {request.description}
          </Text>

        </View>

      </View>

    </FlowFrame>
  );
}

const styles = StyleSheet.create({

  label: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: '#8E8E8E',
    letterSpacing: 0.7,
  },

  darkLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#777777',
    letterSpacing: 0.6,
  },

  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: '#F2F2F2',
  },

  darkText: {
    fontFamily: 'Inter_400Regular',
    color: '#777777',
    fontSize: 13,
    lineHeight: 19,
  },

  contactCard: {
    backgroundColor: '#EDEDED',
    borderRadius: 8,
    padding: 16,
    marginTop: 15,
    marginBottom: 14,
  },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 4,
    backgroundColor: '#2B2B2B',
  },

  contactInfo: {
    flex: 1,
  },

  technicianName: {
    fontFamily: 'Inter_500Medium',
    fontSize: 21,
    color: '#050505',
    letterSpacing: -0.5,
    marginBottom: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#CCCCCC',
    marginVertical: 12,
  },

  phoneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  phone: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    color: '#050505',
  },

  grid: {
    flexDirection: 'row',
    gap: 14,
  },

  tile: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#202020',
    borderRadius: 7,
    minHeight: 105,
    padding: 15,
  },

  address: {
    fontFamily: 'Inter_500Medium',
    fontSize: 21,
    lineHeight: 26,
    color: '#F2F2F2',
    marginTop: 8,
  },

  amount: {
    fontFamily: 'Inter_500Medium',
    fontSize: 34,
    letterSpacing: -1.5,
    color: '#F2F2F2',
    marginVertical: 5,
  },

  published: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 15,
    marginTop: 30,
    marginBottom: 30,
  },

  requestPhoto: {
    width: 56,
    height: 56,
    borderRadius: 5,
    backgroundColor: '#D8D8D8',
  },

  publishedText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 21,
    color: '#A3A3A3',
    marginTop: 5,
  },

  outlineButton: {
    borderWidth: 1,
    borderColor: '#414141',
    backgroundColor: '#0F0F0F',
    borderRadius: 7,
    padding: 19,
    alignItems: 'center',
    marginHorizontal: 8,
  },

  noticeText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#8E8E8E',
    textAlign: 'center',
  },

  notesCard: {
    backgroundColor: '#2B2B2B',
    borderRadius: 8,
    padding: 16,
    marginBottom: 25,
  },

  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },

  notesAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#D8D8D8',
  },

  notesText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    lineHeight: 23,
    color: '#F2F2F2',
  },

  breakdown: {
    marginBottom: 26,
  },

  costRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 18,
  },

  costLabel: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#8E8E8E',
  },

  costValue: {
    fontFamily: 'Inter_400Regular',
    fontSize: 20,
    color: '#F2F2F2',
  },

  darkDivider: {
    height: 1,
    backgroundColor: '#2B2B2B',
    marginBottom: 20,
  },

  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },

  totalAmount: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },

  bigTotal: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 41,
    color: '#F2F2F2',
    letterSpacing: -2,
  },

  currency: {
    fontFamily: 'Inter_400Regular',
    color: '#F2F2F2',
    fontSize: 15,
  },

  methodLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    letterSpacing: 0.5,
    color: '#F2F2F2',
    marginBottom: 10,
  },

  paymentMethods: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },

  methodCard: {
    flex: 1,
    minHeight: 105,
    backgroundColor: '#202020',
    borderWidth: 1,
    borderColor: '#8E8E8E',
    borderRadius: 8,
    padding: 16,
  },

  unavailableMethod: {
    opacity: 0.5,
  },

  selectedMethod: {
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
  },

  methodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  methodTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 23,
    color: '#A3A3A3',
  },

  methodSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#8E8E8E',
    marginTop: 5,
  },

  paymentCard: {
    backgroundColor: '#EDEDED',
    borderRadius: 9,
    padding: 28,
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },

  darkAmount: {
    fontFamily: 'Inter_500Medium',
    fontSize: 48,
    letterSpacing: -2,
    color: '#050505',
  },

});
