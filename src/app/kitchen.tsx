import { Action, Card, Copy, Heading, Page } from '../components/ui';
import { useBookings } from '../state/booking-context';
import { useRouter } from 'expo-router';

export default function Kitchen() {
  const { bookings } = useBookings();
  const router = useRouter();
  const queue = bookings.filter(booking => booking.status === 'confirmed' && booking.preOrder)
    .sort((a, b) => (a.preOrder?.startCookingAt ?? '').localeCompare(b.preOrder?.startCookingAt ?? ''));
  return <Page>
    <Heading>Kitchen queue</Heading>
    <Copy>Local demonstration of confirmed pre-orders.</Copy>
    {!queue.length && <Copy>No confirmed pre-orders.</Copy>}
    {queue.map(booking => <Card key={booking.id}>
      <Copy>{booking.id} · Table {booking.tableNumber}</Copy>
      <Copy>Arrival · {booking.date} {booking.time}</Copy>
      <Copy>Start cooking · {new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tashkent', dateStyle: 'medium', timeStyle: 'short',
      }).format(new Date(booking.preOrder!.startCookingAt))}</Copy>
      {booking.preOrder!.items.map(line => <Copy key={line.item.id}>{line.item.name} × {line.quantity}</Copy>)}
    </Card>)}
    <Action title="Back to My Bookings" secondary onPress={() => router.replace('/bookings')} />
  </Page>;
}
