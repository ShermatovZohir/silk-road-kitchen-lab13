import { useRef, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Action, Card, Copy, Heading, Page } from '../components/ui';
import { menu, priceText } from '../data/menu';
import { canPreOrder, createBooking, orderTotal, type OrderItem } from '../data/booking';
import { useBookings } from '../state/booking-context';

export default function PreOrderScreen() {
  const router = useRouter();
  const { draft, setDraft, bookings, setBookings } = useBookings();
  const [items, setItems] = useState<OrderItem[]>([]);
  const [error, setError] = useState('');
  const submitted = useRef(false);
  if (!draft) return <Page><Heading>No booking selected</Heading><Action title="Book a table" onPress={() => router.replace('/book')} /></Page>;
  const allowed = canPreOrder(draft);
  function change(id: string, delta: number) {
    const item = menu.find(dish => dish.id === id);
    if (!item) return;
    setItems(current => {
      const existing = current.find(line => line.item.id === id);
      if (!existing && delta > 0) return [...current, { item, quantity: 1 }];
      return current.map(line => line.item.id === id ? { ...line, quantity: line.quantity + delta } : line)
        .filter(line => line.quantity > 0);
    });
    setError('');
  }
  function confirm() {
    if (!draft || submitted.current) return;
    const id = 'SRK-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
    const result = createBooking(draft, items, bookings, id);
    if (!result.booking) { setError(result.error); return; }
    submitted.current = true;
    const booking = result.booking;
    setBookings(current => [...current, booking]);
    setDraft(null);
    router.replace({ pathname: '/confirmed/[id]', params: { id } });
  }
  return <Page>
    <Heading>Pre-order</Heading>
    <Copy>{draft.date} · {draft.time} · {draft.guests} guests</Copy>
    <Copy>Choose dishes in advance, or confirm the table without a pre-order.</Copy>
    {!allowed && <Copy>Pre-orders close two hours before arrival. You can still book a table.</Copy>}
    {menu.map(item => {
      const quantity = items.find(line => line.item.id === item.id)?.quantity ?? 0;
      return <Card key={item.id}>
        <Image source={item.photo} style={styles.photo} />
        <Copy>{item.name} · {priceText(item.price)}</Copy>
        <View style={styles.controls}>
          <Action title="−" secondary disabled={!quantity} onPress={() => change(item.id, -1)} />
          <Copy>{quantity}</Copy>
          <Action title="+" secondary disabled={!allowed || quantity >= 20} onPress={() => change(item.id, 1)} />
        </View>
      </Card>;
    })}
    <Heading>Total · {priceText(orderTotal(items))}</Heading>
    {error ? <Copy>{error}</Copy> : null}
    <Action title="Confirm booking" onPress={confirm} />
  </Page>;
}
const styles = StyleSheet.create({
  photo: { width: '100%', height: 120, borderRadius: 10 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 16 },
});
