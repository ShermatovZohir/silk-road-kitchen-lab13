import { Image, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Action, Copy, Heading, Page } from '../../components/ui';
import { menu, priceText } from '../../data/menu';

export default function Dish() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const item = menu.find(dish => dish.id === id);
  if (!item) return <Page><Heading>Dish not found</Heading><Action title="Back to menu" onPress={() => router.replace('/menu')} /></Page>;
  return (
    <Page>
      <Image source={item.photo} style={styles.photo} accessibilityLabel={item.name} />
      <Heading>{item.name}</Heading>
      <Copy>{item.category} · {priceText(item.price)}</Copy>
      <Copy>{item.description}</Copy>
      <Copy>Preparation time · {item.prepMinutes} min</Copy>
      <Action title="Back to menu" secondary onPress={() => router.back()} />
    </Page>
  );
}
const styles = StyleSheet.create({ photo: { width: '100%', height: 240, borderRadius: 16 } });
