import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function tabIcon(symbol: string) {
  return ({ focused }: { focused: boolean }) => <Text style={{ color: focused ? '#173e35' : '#68776e', fontSize: 24, lineHeight: 28 }}>{symbol}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#173e35',
      tabBarStyle: { backgroundColor: '#fff8eb', borderTopColor: '#ddcfb8', height: 80, paddingTop: 6, paddingBottom: 8 },
      tabBarLabelStyle: { height: 22, maxHeight: 24, fontSize: 14, lineHeight: 20, fontWeight: '600' },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon('⌂') }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: tabIcon('≡') }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarIcon: tabIcon('▤') }} />
    </Tabs>
  );
}
