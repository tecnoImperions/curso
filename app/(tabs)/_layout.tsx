import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function TabIcon({ label, icon }: { label: string; icon: string }) {
  return <Text style={{ fontSize: 18 }}>{icon}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
          elevation: 12,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: -4 },
        },
        tabBarActiveTintColor: '#B71C1C',
        tabBarInactiveTintColor: '#B0BEC5',
        tabBarLabelStyle: {
          fontSize: 9,
          fontWeight: '700',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 18 }}>🏠</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="explorar"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 18 }}>🔍</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="game"
        options={{
          title: 'Game',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 18 }}>🎮</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="estadistica"
        options={{
          title: 'Estadística',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 18 }}>📊</Text>
          ),
        }}
      />
    </Tabs>
  );
}