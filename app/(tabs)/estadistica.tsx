import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import DATA from './data.json';

type Stat = (typeof DATA.estadisticas)[0];
type Mision = (typeof DATA.misiones)[0];

export default function EstadisticaScreen() {
  const { usuario } = DATA;

  const renderStat = ({ item, index }: { item: Stat; index: number }) => (
    <View style={[styles.statCard, index % 2 !== 0 && { marginLeft: 10 }]}>
      <View style={[styles.statIconBox, { backgroundColor: item.color + '22' }]}>
        <Text style={styles.statIconText}>{item.icono}</Text>
      </View>
      <Text style={[styles.statValor, { color: item.color }]}>{item.valor}</Text>
      <Text style={styles.statLabel}>{item.label}</Text>
    </View>
  );

  const renderMision = ({ item }: { item: Mision }) => (
    <View style={styles.misionRow}>
      <View
        style={[
          styles.misionDot,
          { backgroundColor: item.completada ? '#4CAF50' : '#FF9800' },
        ]}
      />
      <View style={styles.misionInfo}>
        <Text style={styles.misionNombre}>{item.titulo}</Text>
        <Text style={styles.misionMeta}>
          {item.dificultad} · {item.xp} XP
        </Text>
      </View>
      <Text
        style={[
          styles.misionEstado,
          { color: item.completada ? '#388E3C' : '#F57C00' },
        ]}
      >
        {item.completada ? '✓' : '○'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Cat Trainer Pro Hero ── */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroTitle}>Cat Trainer Pro</Text>
              <Text style={styles.heroSubtitle}>DASHBOARD DE ENTRENAMIENTO</Text>
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>LVL {usuario.nivel}</Text>
            </View>
          </View>

          <View style={styles.heroStats}>
            <View style={styles.heroStatBox}>
              <Text style={styles.heroStatVal}>
                {(usuario.xpTotales / 1000).toFixed(1)}k
              </Text>
              <Text style={styles.heroStatLabel}>XP Totales</Text>
            </View>
            <View style={[styles.heroStatBox, styles.heroStatBoxRed]}>
              <Text style={[styles.heroStatVal, { color: '#FFFFFF' }]}>
                {usuario.eficiencia}%
              </Text>
              <Text style={[styles.heroStatLabel, { color: '#FFCDD2' }]}>
                Eficiencia
              </Text>
            </View>
          </View>

          {/* Imagen simulada */}
          <View style={styles.imgPlaceholder}>
            <Text style={styles.imgEmoji}>🐱🐱🐱</Text>
            <Text style={styles.imgLabel}>Entrenamiento #7mf</Text>
            <View style={styles.completadoBadge}>
              <Text style={styles.completadoText}>COMPLETADO</Text>
            </View>
          </View>
        </View>

        {/* ── Stats Grid FlatList 2 cols ── */}
        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <FlatList
          data={DATA.estadisticas}
          renderItem={renderStat}
          keyExtractor={(item) => item.id}
          numColumns={2}
          key="2-cols-stats"
          scrollEnabled={false}
          contentContainerStyle={styles.statsGrid}
        />

        {/* ── Historial Misiones FlatList ── */}
        <Text style={styles.sectionTitle}>Historial de Misiones</Text>
        <View style={styles.misionesCard}>
          <FlatList
            data={DATA.misiones}
            renderItem={renderMision}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F5F5' },

  heroCard: {
    backgroundColor: '#FFFFFF',
    margin: 14,
    borderRadius: 22,
    padding: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  heroTitle:    { fontSize: 20, fontWeight: '900', color: '#1A237E', letterSpacing: -0.3 },
  heroSubtitle: {
    fontSize: 10,
    color: '#EF5350',
    fontWeight: '700',
    letterSpacing: 0.8,
    marginTop: 3,
  },
  levelBadge: {
    backgroundColor: '#1A237E',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 10,
  },
  levelText: { fontSize: 12, fontWeight: '900', color: '#FFFFFF', letterSpacing: 0.5 },

  heroStats: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  heroStatBox: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    padding: 14,
  },
  heroStatBoxRed: { backgroundColor: '#EF5350' },
  heroStatVal:   { fontSize: 22, fontWeight: '900', color: '#1A237E' },
  heroStatLabel: { fontSize: 11, color: '#90A4AE', fontWeight: '600', marginTop: 2 },

  imgPlaceholder: {
    height: 90,
    backgroundColor: '#E3F2FD',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
  },
  imgEmoji: { fontSize: 28 },
  imgLabel: { flex: 1, fontSize: 12, fontWeight: '700', color: '#1A237E' },
  completadoBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  completadoText: { fontSize: 9, fontWeight: '800', color: '#388E3C', letterSpacing: 0.5 },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A237E',
    marginHorizontal: 14,
    marginTop: 6,
    marginBottom: 10,
    letterSpacing: -0.2,
  },

  // FlatList stats 2 cols
  statsGrid: { paddingHorizontal: 14, paddingBottom: 8 },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  statIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statIconText: { fontSize: 22 },
  statValor:    { fontSize: 22, fontWeight: '900', marginBottom: 4 },
  statLabel:    { fontSize: 10, color: '#90A4AE', fontWeight: '600', textAlign: 'center' },

  misionesCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 14,
    marginBottom: 24,
    borderRadius: 18,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  misionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },
  misionDot:    { width: 10, height: 10, borderRadius: 5, marginRight: 12 },
  misionInfo:   { flex: 1 },
  misionNombre: { fontSize: 13, fontWeight: '700', color: '#1A237E' },
  misionMeta:   { fontSize: 10, color: '#90A4AE', fontWeight: '500', marginTop: 2 },
  misionEstado: { fontSize: 18, fontWeight: '900' },
  separator:    { height: 1, backgroundColor: '#F5F5F5', marginLeft: 22 },
});