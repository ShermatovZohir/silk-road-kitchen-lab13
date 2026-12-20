import { useLocalSearchParams, useRouter } from 'expo-router';
import { Action, Card, Copy, Heading, Page } from '../../components/ui';
import { orderTotal } from '../../data/booking';
import { priceText } from '../../data/menu';
import { useBookings } from '../../state/booking-context';

export default function Confirmed() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBookings();
  const router = useRouter();
  const booking = bookings.find(item => item.id === id);
  if (!booking) return <Page><Heading>Booking not found</Heading><Action title="My Bookings" onPress={() => router.replace('/bookings')} /></Page>;
  return <Page>
    <Heading>Booking confirmed</Heading>
    <Card>
      <Copy>Reference · {booking.id}</Copy>
      <Copy>{booking.date} · {booking.time}</Copy>
      <Copy>Table {booking.tableNumber} · {booking.guests} guests</Copy>
      <Copy>Status · {booking.status}</Copy>
      {booking.preOrder ? <>
        {booking.preOrder.items.map(line => <Copy key={line.item.id}>{line.item.name} × {line.quantity}</Copy>)}
        <Copy>Total · {priceText(orderTotal(booking.preOrder.items))}</Copy>
      </> : <Copy>No pre-order.</Copy>}
    </Card>
    <Action title="My Bookings" onPress={() => router.replace('/bookings')} />
  </Page>;
}
