import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import DATA from './data.json';

const { width } = Dimensions.get('window');

export default function InicioScreen() {
  const { usuario } = DATA;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Saludo ── */}
        <View style={styles.saludoRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.saludoSub}>Hola de nuevo,</Text>
            <Text style={styles.saludoNombre} numberOfLines={1}>
              {usuario.nombre}
            </Text>
          </View>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{usuario.avatar}</Text>
          </View>
        </View>

        {/* ── Hero Card ── */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>UPDS Mobile</Text>
          <Text style={styles.heroSub}>Sincronía Aérea v4.0</Text>
          <TouchableOpacity style={styles.heroBtn} activeOpacity={0.8}>
            <Text style={styles.heroBtnText}>VER ESTADADO</Text>
          </TouchableOpacity>
        </View>

        {/* ── Panel de Control ── */}
        <Text style={styles.sectionTitle}>Panel de Control</Text>
        <View style={styles.panelRow}>
          <TouchableOpacity style={styles.panelCard} activeOpacity={0.8}>
            <Text style={styles.panelIcon}>🎮</Text>
            <Text style={styles.panelLabel}>Play Game</Text>
            <Text style={styles.panelDesc}>Registrar sesión</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.panelCard} activeOpacity={0.8}>
            <Text style={styles.panelIcon}>📊</Text>
            <Text style={styles.panelLabel}>Analytics</Text>
            <Text style={styles.panelDesc}>API de Datos</Text>
          </TouchableOpacity>
        </View>

        {/* ── Stats rápidas ── */}
        <Text style={styles.sectionTitle}>Resumen</Text>
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: '#FFF3E0' }]}>
            <Text style={styles.statValue}>
              {(usuario.xpTotales / 1000).toFixed(1)}k
            </Text>
            <Text style={styles.statLabel}>XP Totales</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: '#E8F5E9' }]}>
            <Text style={styles.statValue}>{usuario.eficiencia}%</Text>
            <Text style={styles.statLabel}>Eficiencia</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: '#EDE7F6' }]}>
            <Text style={styles.statValue}>Nv {usuario.nivel}</Text>
            <Text style={styles.statLabel}>Nivel</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F5F5' },
  scroll: { padding: 16, paddingBottom: 20 },

  saludoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  saludoSub:    { fontSize: 13, color: '#90A4AE', fontWeight: '500' },
  saludoNombre: { fontSize: 20, fontWeight: '900', color: '#1A237E', marginTop: 2 },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFCDD2',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#B71C1C',
    marginLeft: 12,
  },
  avatarText: { fontSize: 22 },

  heroCard: {
    backgroundColor: '#B71C1C',
    borderRadius: 20,
    padding: 22,
    marginBottom: 22,
    elevation: 6,
    shadowColor: '#B71C1C',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  heroTitle:   { fontSize: 24, fontWeight: '900', color: '#FFFFFF', letterSpacing: -0.5 },
  heroSub:     { fontSize: 13, color: '#FFCDD2', fontWeight: '600', marginTop: 4, marginBottom: 16 },
  heroBtn:     {
    alignSelf: 'flex-start',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  heroBtnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 11, letterSpacing: 0.8 },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A237E',
    marginBottom: 10,
    letterSpacing: -0.2,
  },

  panelRow: { flexDirection: 'row', gap: 12, marginBottom: 22 },
  panelCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  panelIcon:  { fontSize: 30, marginBottom: 8 },
  panelLabel: { fontSize: 13, fontWeight: '800', color: '#1A237E' },
  panelDesc:  { fontSize: 10, color: '#90A4AE', marginTop: 3, fontWeight: '500' },

  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  statValue: { fontSize: 16, fontWeight: '900', color: '#1A237E' },
  statLabel: {
    fontSize: 9,
    color: '#78909C',
    fontWeight: '600',
    marginTop: 3,
    textAlign: 'center',
  },
});