import { Image, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Action, Copy, Heading, Page, colors } from '../../components/ui';

export default function Home() {
  const router = useRouter();
  return (
    <Page>
      <Text style={styles.eyebrow}>TASHKENT · FAMILY RESTAURANT</Text>
      <Heading>Silk Road Kitchen</Heading>
      <Image source={require('../../../assets/photos/restaurant.jpg')} style={styles.photo} accessibilityLabel="Restaurant dining room" />
      <Copy>Open daily 11:00–23:00</Copy>
      <Action title="Book a table" onPress={() => router.push('/book')} />
      <Action title="View menu" secondary onPress={() => router.push('/menu')} />
    </Page>
  );
}
const styles = StyleSheet.create({
  eyebrow: { color: colors.gold, fontSize: 14, fontWeight: '700', letterSpacing: 1.2, marginTop: 18 },
  photo: { width: '100%', height: 220, borderRadius: 16 },
});
