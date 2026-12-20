import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#173e35',
      tabBarStyle: { backgroundColor: '#fff8eb', borderTopColor: '#ddcfb8' },
      tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
    </Tabs>
  );
}
