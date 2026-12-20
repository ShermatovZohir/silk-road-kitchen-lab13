import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Action, Card, Copy, Field, Heading, Page } from '../components/ui';
import { Choices } from '../components/choice';
import { freeTable, localDate, nextAvailable, slotMillis, times, validContact, type Slot } from '../data/booking';
import { useBookings } from '../state/booking-context';

export default function Book() {
  const router = useRouter();
  const { bookings, setDraft } = useBookings();
  const dates = Array.from({ length: 14 }, (_, i) => localDate(i));
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('4');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [available, setAvailable] = useState<number | null>(null);
  const [suggestion, setSuggestion] = useState<Slot | undefined>();
  const slot = { date, time, guests: Number(guests) };
  function change() { setAvailable(null); setMessage(''); setSuggestion(undefined); }
  function check() {
    change();
    if (!validContact({ name, phone })) { setMessage('Enter a name and a phone number with at least 9 digits.'); return; }
    if (slotMillis(slot) <= Date.now()) { setMessage('Choose a future time.'); return; }
    const table = freeTable(slot, bookings);
    if (table) { setAvailable(table.number); setMessage('This time is available.'); }
    else { setMessage('No suitable table is free at this time.'); setSuggestion(nextAvailable(slot, bookings)); }
  }
  function proceed() {
    const table = freeTable(slot, bookings);
    if (!table || slotMillis(slot) <= Date.now()) { check(); return; }
    setDraft({ ...slot, customer: { name: name.trim(), phone: phone.trim() }, tableNumber: table.number });
    router.push('/preorder');
  }
  return <Page>
    <Heading>Book a table</Heading>
    <Field label="Customer name" value={name} onChangeText={v => { setName(v); change(); }} />
    <Field label="Phone number" value={phone} keyboardType="phone-pad" onChangeText={v => { setPhone(v); change(); }} />
    <Choices label="Date" values={dates} selected={date} horizontal onSelect={v => { setDate(v); change(); }} />
    <Choices label="Time (Tashkent)" values={times} selected={time} horizontal onSelect={v => { setTime(v); change(); }} />
    <Choices label="Number of guests" values={['1','2','3','4','5','6','7','8']} selected={guests} onSelect={v => { setGuests(v); change(); }} />
    <Action title="Check availability" onPress={check} />
    {message ? <Card><Copy>{message}</Copy>
      {available !== null && <><Copy>Table {available}</Copy><Action title="Continue to pre-order" onPress={proceed} /></>}
      {suggestion && <Action secondary title={'Try ' + suggestion.date + ' at ' + suggestion.time}
        onPress={() => { setDate(suggestion.date); setTime(suggestion.time); change(); }} />}
    </Card> : null}
  </Page>;
}
