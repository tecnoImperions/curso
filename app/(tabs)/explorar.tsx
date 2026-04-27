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
  ScrollView,
} from 'react-native';
import DATA from './data.json';

type Recurso = (typeof DATA.recursosPopulares)[0];

// Categorías definidas localmente con filtro real por tipo
const CATEGORIAS = [
  { id: 'Todos',     label: 'Tutoriales', tipos: ['PDF', 'Video'] },
  { id: 'PDF',       label: 'Hardware',   tipos: ['PDF'] },
  { id: 'Video',     label: 'Software',   tipos: ['Video'] },
  { id: 'Hangares',  label: 'Hangares',   tipos: [] },
];

export default function ExplorarScreen() {
  const [busqueda, setBusqueda]     = useState('');
  const [categoriaId, setCatId]     = useState('Todos');

  const recursosFiltrados = DATA.recursosPopulares.filter((r) => {
    const matchBusqueda = r.titulo.toLowerCase().includes(busqueda.toLowerCase());
    const cat = CATEGORIAS.find((c) => c.id === categoriaId);
    const matchCat =
      categoriaId === 'Todos' ||
      (cat && cat.tipos.length > 0 && cat.tipos.includes(r.tipo));
    return matchBusqueda && matchCat;
  });

  const renderRecurso = ({ item }: { item: Recurso }) => (
    <TouchableOpacity
      style={styles.recursoItem}
      activeOpacity={0.75}
      onPress={() =>
        alert(`📂 ${item.titulo}\nTipo: ${item.tipo}\nTamaño: ${item.tamaño}`)
      }
    >
      <View style={[styles.recursoIconBox, { backgroundColor: item.color + '22' }]}>
        <Text style={styles.recursoIconText}>{item.icono}</Text>
      </View>
      <View style={styles.recursoInfo}>
        <Text style={styles.recursoTitulo} numberOfLines={1}>
          {item.titulo}
        </Text>
        <Text style={styles.recursoMeta}>
          {item.tipo} · {item.tamaño} · {item.actualizacion}
        </Text>
      </View>
      <Text style={styles.recursoArrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Título */}
      <View style={styles.topBar}>
        <Text style={styles.pageTitle}>Explorar</Text>
      </View>

      {/* Buscador */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar recursos de ingeniería..."
          placeholderTextColor="#B0BEC5"
          value={busqueda}
          onChangeText={setBusqueda}
          returnKeyType="search"
        />
        {busqueda.length > 0 && (
          <TouchableOpacity onPress={() => setBusqueda('')}>
            <Text style={{ fontSize: 18, color: '#B0BEC5' }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Categorías — ScrollView horizontal fuera del FlatList */}
      <Text style={styles.sectionLabel}>Categorías</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriasScroll}
        style={styles.categoriasContainer}
      >
        {CATEGORIAS.map((cat) => {
          const activa = categoriaId === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.chip, activa && styles.chipActiva]}
              onPress={() => setCatId(cat.id)}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, activa && styles.chipTextActiva]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Contador */}
      <Text style={styles.contador}>
        {recursosFiltrados.length}{' '}
        {recursosFiltrados.length === 1 ? 'recurso' : 'recursos'}
      </Text>

      {/* FlatList recursos */}
      <Text style={[styles.sectionLabel, { marginHorizontal: 16, marginBottom: 8 }]}>
        Recursos Populares
      </Text>
      <FlatList
        data={recursosFiltrados}
        renderItem={renderRecurso}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>Sin resultados</Text>
            {busqueda.length > 0 && (
              <Text style={styles.emptySubtext}>para "{busqueda}"</Text>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },

  topBar: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6 },
  pageTitle: { fontSize: 26, fontWeight: '900', color: '#1A237E', letterSpacing: -0.5 },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  searchIcon:  { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#37474F', fontWeight: '500' },

  sectionLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A237E',
    marginLeft: 16,
    marginBottom: 10,
    letterSpacing: -0.2,
  },

  categoriasContainer: { flexGrow: 0, marginBottom: 4 },
  categoriasScroll: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 2,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: '#F0F0F0',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
  },
  chipActiva:     { backgroundColor: '#B71C1C', borderColor: '#B71C1C' },
  chipText:       { fontSize: 13, fontWeight: '600', color: '#546E7A' },
  chipTextActiva: { color: '#FFFFFF', fontWeight: '700' },

  contador: {
    fontSize: 11,
    color: '#90A4AE',
    fontWeight: '500',
    marginLeft: 16,
    marginTop: 6,
    marginBottom: 10,
  },

  listContent: { paddingHorizontal: 16, paddingBottom: 20 },

  recursoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  recursoIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recursoIconText: { fontSize: 22 },
  recursoInfo:    { flex: 1 },
  recursoTitulo:  { fontSize: 14, fontWeight: '700', color: '#1A237E', marginBottom: 3 },
  recursoMeta:    { fontSize: 11, color: '#90A4AE', fontWeight: '500' },
  recursoArrow:   { fontSize: 24, color: '#CFD8DC' },

  emptyBox:     { alignItems: 'center', paddingVertical: 40 },
  emptyIcon:    { fontSize: 40, marginBottom: 10 },
  emptyText:    { fontSize: 15, color: '#78909C', fontWeight: '700' },
  emptySubtext: { fontSize: 12, color: '#B0BEC5', marginTop: 4 },
});