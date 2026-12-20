import { Image, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Card, Copy, Heading, Page } from '../../components/ui';
import { menu, priceText } from '../../data/menu';

export default function Menu() {
  const router = useRouter();
  return (
    <Page>
      <Heading>Menu</Heading>
      <Copy>Choose a dish to see its details.</Copy>
      {(['Mains', 'Salads'] as const).map(category => (
        <Card key={category}>
          <Heading>{category}</Heading>
          {menu.filter(item => item.category === category).map(item => (
            <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={'View ' + item.name}
              onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}>
              <Image source={item.photo} style={styles.photo} />
              <Copy>{item.name} · {priceText(item.price)}</Copy>
            </Pressable>
          ))}
        </Card>
      ))}
    </Page>
  );
}
const styles = StyleSheet.create({ photo: { width: '100%', height: 150, borderRadius: 10 } });
