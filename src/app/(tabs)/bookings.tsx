import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Action, Card, Copy, Heading, Page } from '../../components/ui';
import { orderTotal } from '../../data/booking';
import { priceText } from '../../data/menu';
import { useBookings } from '../../state/booking-context';

export default function Bookings() {
  const { bookings, setBookings } = useBookings();
  const [cancelling, setCancelling] = useState<string | null>(null);
  const router = useRouter();
  function cancel(id: string) {
    setBookings(current => current.map(booking => booking.id === id ? { ...booking, status: 'cancelled' } : booking));
    setCancelling(null);
  }
  const sorted = [...bookings].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  return <Page>
    <Heading>My Bookings</Heading>
    {!sorted.length && <Card><Copy>You have no bookings yet.</Copy><Action title="Book a table" onPress={() => router.push('/book')} /></Card>}
    {sorted.map(booking => <Card key={booking.id}>
      <Copy>{booking.id} · {booking.status}</Copy>
      <Copy>{booking.date} · {booking.time}</Copy>
      <Copy>Table {booking.tableNumber} · {booking.guests} guests</Copy>
      {booking.preOrder && <>
        {booking.preOrder.items.map(line => <Copy key={line.item.id}>{line.item.name} × {line.quantity}</Copy>)}
        <Copy>Total · {priceText(orderTotal(booking.preOrder.items))}</Copy>
      </>}
      {booking.status !== 'cancelled' && (cancelling === booking.id ? <>
        <Copy>Cancel this booking?</Copy>
        <Action title="Yes, cancel booking" onPress={() => cancel(booking.id)} />
        <Action title="Keep booking" secondary onPress={() => setCancelling(null)} />
      </> : <Action title="Cancel booking" secondary onPress={() => setCancelling(booking.id)} />)}
    </Card>)}
    <Action title="Kitchen queue (demo)" secondary onPress={() => router.push('/kitchen')} />
  </Page>;
}
