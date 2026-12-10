import { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import {
  FlowFrame,
  FlowHeading,
  Progress,
} from './OffersScreen';

import {
  formatDay,
  formatTime,
  getOffers,
  statusLabel,
} from './serviceFlow';

import type { RequestRecord } from './serviceFlow';
import type { Tab } from './componentes/BottomNav';

type Filter =
  | 'Todas'
  | 'En curso'
  | 'Terminadas'
  | 'Canceladas';

type Props = {
  records: RequestRecord[];
  now: number;
  onOpen: (id: string) => void;
  onTab: (tab: Tab) => void;
};

export default function ActivityScreen({
  records,
  now,
  onOpen,
  onTab,
}: Props) {

  const [filter, setFilter] =
    useState<Filter>('Todas');

  const filters: Filter[] = [
    'Todas',
    'En curso',
    'Terminadas',
    'Canceladas',
  ];

  const active = records.filter(record =>
    record.status === 'open' ||
    record.status === 'scheduled' ||
    record.status === 'working'
  );

  const previous = records.filter(record =>
    record.status === 'finished' ||
    record.status === 'paid' ||
    record.status === 'cancelled'
  );

  const visibleActive =
    filter === 'Todas' || filter === 'En curso'
      ? active
      : [];

  const visiblePrevious = previous.filter(record => {

    if (filter === 'Todas') {
      return true;
    }

    if (filter === 'Terminadas') {
      return (
        record.status === 'finished' ||
        record.status === 'paid'
      );
    }

    if (filter === 'Canceladas') {
      return record.status === 'cancelled';
    }

    return false;
  });

  return (
    <FlowFrame
      activeTab="activity"
      onTab={onTab}
      headerRight={
        <Text style={styles.label}>
          {records.length}{' '}
          {records.length === 1 ? 'SERVICIO' : 'SERVICIOS'}
        </Text>
      }
    >

      <FlowHeading
        label="HISTORIAL"
        title="Tu "
        italic="actividad."
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filterContent}
      >

        {filters.map(option => (

          <TouchableOpacity
            key={option}
            onPress={() => setFilter(option)}
            activeOpacity={0.8}
            style={[
              styles.filter,
              filter === option && styles.activeFilter,
            ]}
          >

            <Text style={[
              styles.filterText,
              filter === option && styles.activeFilterText,
            ]}>
              {option}
            </Text>

          </TouchableOpacity>

        ))}

      </ScrollView>

      {visibleActive.length > 0 && (

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            EN CURSO
          </Text>

          {visibleActive.map(record => {

            const offers = getOffers(record, now);

            const step =
              record.status === 'scheduled' ? 3 :
              record.status === 'working' ? 4 :
              offers.length > 0 ? 2 : 1;

            return (
              <TouchableOpacity
                key={record.id}
                style={styles.activeCard}
                activeOpacity={0.8}
                onPress={() => onOpen(record.id)}
              >

                <View style={styles.cardHeader}>

                  <Text style={styles.activeStatus}>
                    ● {statusLabel(record, now).toUpperCase()}
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={24}
                    color="#050505"
                  />

                </View>

                <Text
                  style={styles.activeTitle}
                  numberOfLines={2}
                >
                  {record.description}
                </Text>

                <Text style={styles.activeMeta}>
                  {record.selected
                    ? `${record.selected.name} · ${
                        formatDay(record.selected.arrival)
                      }, ${
                        formatTime(record.selected.arrival)
                      } · $${record.selected.price}`
                    : `${record.service} · ${
                        offers.length > 0
                          ? `${offers.length} ofertas`
                          : 'En espera de ofertas'
                      }`}
                </Text>

                <Progress step={step} />

              </TouchableOpacity>
            );
          })}

        </View>

      )}

      {visiblePrevious.length > 0 && (

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            ANTERIORES
          </Text>

          {visiblePrevious.map(record => {

            const cancelled =
              record.status === 'cancelled';

            return (
              <TouchableOpacity
                key={record.id}
                disabled={cancelled}
                activeOpacity={0.8}
                onPress={() => onOpen(record.id)}
                style={styles.previousRow}
              >

                <View style={[
                  styles.serviceIcon,
                  cancelled && styles.cancelledIcon,
                ]}>

                  <Ionicons
                    name={
                      record.service === 'Plomería'
                        ? 'water-outline'
                        : 'flash-outline'
                    }
                    size={25}
                    color="#A3A3A3"
                  />

                </View>

                <View style={styles.previousInfo}>

                  <Text
                    numberOfLines={2}
                    style={[
                      styles.previousTitle,
                      cancelled && { color: '#8E8E8E' },
                    ]}
                  >
                    {record.description}
                  </Text>

                 <Text style={styles.previousMeta}>
  {record.service} · {
    formatDay(record.createdAt)
  }
  {record.review
    ? ` · ★ ${record.review.rating}`
    : ''}
</Text>

                </View>

                <View style={styles.previousPrice}>

                  <Text style={[
                    styles.price,
                    cancelled && { color: '#8E8E8E' },
                  ]}>
                    {cancelled
                      ? '—'
                      : record.selected
                        ? `$${record.selected.price}`
                        : '—'}
                  </Text>

                  <Text style={styles.label}>
                    {statusLabel(record, now).toUpperCase()}
                  </Text>

                </View>

              </TouchableOpacity>
            );
          })}

        </View>

      )}

      {visibleActive.length === 0 &&
        visiblePrevious.length === 0 && (

          <Text style={styles.empty}>
            {filter === 'Todas'
              ? 'Todavía no tienes servicios registrados.'
              : filter === 'En curso'
                ? 'No tienes servicios en curso.'
                : filter === 'Terminadas'
                  ? 'Todavía no tienes servicios terminados.'
                  : 'No tienes servicios cancelados.'}
          </Text>

        )}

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

  filters: {
    flexGrow: 0,
    marginBottom: 28,
  },

  filterContent: {
    gap: 8,
    paddingRight: 12,
  },

  filter: {
    borderWidth: 1,
    borderColor: '#8E8E8E',
    borderRadius: 50,
    paddingVertical: 10,
    paddingHorizontal: 17,
  },

  activeFilter: {
    backgroundColor: '#EDEDED',
    borderColor: '#EDEDED',
  },

  filterText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#A3A3A3',
  },

  activeFilterText: {
    color: '#050505',
  },

  section: {
    marginBottom: 26,
  },

  sectionTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#8E8E8E',
    marginBottom: 12,
  },

  activeCard: {
    backgroundColor: '#EDEDED',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  activeStatus: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: '#050505',
    letterSpacing: 0.7,
  },

  activeTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 23,
    letterSpacing: -0.8,
    color: '#050505',
  },

  activeMeta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: '#666666',
    lineHeight: 19,
    marginTop: 7,
  },

  previousRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#2B2B2B',
  },

  serviceIcon: {
    width: 42,
    height: 42,
    borderRadius: 7,
    backgroundColor: '#202020',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelledIcon: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2B2B2B',
  },

  previousInfo: {
    flex: 1,
    minWidth: 0,
  },

  previousTitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
    color: '#F2F2F2',
  },

  previousMeta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#8E8E8E',
    marginTop: 5,
  },

  previousPrice: {
    alignItems: 'flex-end',
    gap: 5,
  },

  price: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: '#F2F2F2',
  },

  empty: {
    fontFamily: 'Inter_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#8E8E8E',
    marginTop: 10,
  },
});