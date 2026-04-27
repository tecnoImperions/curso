import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import DATA from './data.json';

type Dificultad = 'EASY' | 'MEDIUM' | 'HARD';
type Mision = (typeof DATA.misiones)[0];

const { width } = Dimensions.get('window');

const DIFICULTAD_COLORES: Record<Dificultad, string> = {
  EASY:   '#4CAF50',
  MEDIUM: '#FF9800',
  HARD:   '#EF5350',
};

export default function GameScreen() {
  const [piloto, setPiloto]         = useState('Juan Revollo');
  const [dificultad, setDificultad] = useState<Dificultad>('HARD');

  const misionesFiltradas = DATA.misiones.filter(
    (m) => m.dificultad === dificultad
  );

  const renderMision = ({ item }: { item: Mision }) => {
    const color = DIFICULTAD_COLORES[item.dificultad as Dificultad];
    return (
      <TouchableOpacity
        style={styles.misionCard}
        activeOpacity={0.8}
        onPress={() =>
          alert(
            `🚁 ${item.titulo}\n${item.descripcion}\nDificultad: ${item.dificultad}\nXP: ${item.xp}\n${item.completada ? '✅ Completada' : '⏳ Pendiente'}`
          )
        }
      >
        <View style={styles.misionHeader}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={styles.misionTitulo}>{item.titulo}</Text>
            <Text style={styles.misionDesc}>{item.descripcion}</Text>
          </View>
          <View
            style={[
              styles.estadoBadge,
              { backgroundColor: item.completada ? '#E8F5E9' : '#FFF8E1' },
            ]}
          >
            <Text
              style={[
                styles.estadoText,
                { color: item.completada ? '#388E3C' : '#F57C00' },
              ]}
            >
              {item.completada ? 'LISTO' : 'PEND.'}
            </Text>
          </View>
        </View>

        {/* Barra poder */}
        <View style={styles.barraRow}>
          <Text style={styles.barraLabel}>PODER</Text>
          <View style={styles.barraTrack}>
            <View
              style={[
                styles.barraFill,
                { width: `${item.poder}%`, backgroundColor: color },
              ]}
            />
          </View>
          <Text style={[styles.barraPct, { color }]}>{item.poder}%</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>XP</Text>
            <Text style={styles.statVal}>{item.xp.toLocaleString()}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>GANANCIA</Text>
            <Text style={[styles.statVal, { color: '#388E3C' }]}>
              +{item.ganancia} XP
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const ListHeader = () => (
    <View style={styles.missionControl}>
      {/* Logo + título */}
      <View style={styles.mcHeader}>
        <View style={styles.mcLogo}>
          <Text style={{ fontSize: 22 }}>🟥</Text>
        </View>
        <View>
          <Text style={styles.mcTitle}>Mission Control</Text>
          <Text style={styles.mcSub}>UPDS · SINCRONÍA AÉREA</Text>
        </View>
      </View>

      {/* Pilot Profile */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>PILOT PROFILE</Text>
        <TextInput
          style={styles.fieldInput}
          value={piloto}
          onChangeText={setPiloto}
          placeholderTextColor="#7986CB"
          selectionColor="#EF5350"
        />
      </View>

      {/* Selección de Riesgo */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>SELECCIÓN DE RIESGO</Text>
        <View style={styles.riesgoRow}>
          {(['EASY', 'MEDIUM', 'HARD'] as Dificultad[]).map((d) => {
            const isSelected = dificultad === d;
            const color = DIFICULTAD_COLORES[d];
            return (
              <TouchableOpacity
                key={d}
                style={[
                  styles.riesgoBtn,
                  isSelected && {
                    borderColor: color,
                    borderWidth: 2.5,
                    backgroundColor: color + '22',
                  },
                ]}
                onPress={() => setDificultad(d)}
                activeOpacity={0.8}
              >
                <View
                  style={[styles.riesgoCircle, { backgroundColor: color }]}
                />
                <Text style={styles.riesgoLabel}>{d}</Text>
                {isSelected && (
                  <View
                    style={[styles.riesgoDot, { backgroundColor: color }]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={styles.misionesTitle}>
        Misiones ·{' '}
        {dificultad === 'EASY' ? '🟢' : dificultad === 'MEDIUM' ? '🟡' : '🔴'}{' '}
        {dificultad}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#1A237E" />
      <FlatList
        data={misionesFiltradas}
        renderItem={renderMision}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>🚀</Text>
            <Text style={styles.emptyText}>
              Sin misiones en dificultad {dificultad}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:      { flex: 1, backgroundColor: '#F0F2F5' },
  listContent: { paddingBottom: 20 },

  missionControl: {
    backgroundColor: '#1A237E',
    padding: 18,
    paddingBottom: 22,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 14,
  },
  mcHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 12,
  },
  mcLogo: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#EF5350',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mcTitle: { fontSize: 19, fontWeight: '900', color: '#FFFFFF', letterSpacing: -0.3 },
  mcSub:   {
    fontSize: 10,
    color: '#7986CB',
    fontWeight: '600',
    letterSpacing: 0.8,
    marginTop: 2,
  },

  fieldGroup:  { marginBottom: 16 },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#7986CB',
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  fieldInput: {
    backgroundColor: '#283593',
    borderRadius: 12,
    padding: 13,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  riesgoRow: { flexDirection: 'row', gap: 8 },
  riesgoBtn: {
    flex: 1,
    backgroundColor: '#283593',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 6,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  riesgoCircle: { width: 34, height: 34, borderRadius: 17 },
  riesgoLabel:  { fontSize: 9, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
  riesgoDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  misionesTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7986CB',
    letterSpacing: 0.8,
    marginTop: 4,
    textTransform: 'uppercase',
  },

  misionCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 14,
    marginBottom: 12,
    borderRadius: 18,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  misionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  misionTitulo: { fontSize: 14, fontWeight: '800', color: '#1A237E', marginBottom: 3 },
  misionDesc:   { fontSize: 11, color: '#90A4AE', fontWeight: '500' },
  estadoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  estadoText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },

  barraRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  barraLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#90A4AE',
    width: 38,
    letterSpacing: 0.3,
  },
  barraTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#ECEFF1',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barraFill: { height: '100%', borderRadius: 3 },
  barraPct:  { fontSize: 12, fontWeight: '800', width: 36, textAlign: 'right' },

  statsRow: { flexDirection: 'row', gap: 20 },
  statItem: {},
  statLabel: { fontSize: 9, color: '#90A4AE', fontWeight: '600', letterSpacing: 0.5 },
  statVal:   { fontSize: 15, fontWeight: '900', color: '#1A237E', marginTop: 2 },

  emptyBox:  { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 16 },
  emptyIcon: { fontSize: 40, marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#90A4AE', fontWeight: '600', textAlign: 'center' },
});