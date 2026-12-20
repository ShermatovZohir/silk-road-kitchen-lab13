import type { MenuItem } from './menu';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type Customer = { name: string; phone: string };
export type Table = { number: number; seats: number };
export type OrderItem = { item: MenuItem; quantity: number };
export type PreOrder = { items: OrderItem[]; startCookingAt: string };
export type Slot = { date: string; time: string; guests: number };
export type BookingDraft = Slot & { customer: Customer; tableNumber: number };
export type Booking = BookingDraft & { id: string; status: BookingStatus; preOrder?: PreOrder };

export const tables: Table[] = [
  { number: 1, seats: 2 }, { number: 2, seats: 4 },
  { number: 3, seats: 4 }, { number: 4, seats: 6 }, { number: 5, seats: 8 },
];
export const times = Array.from({ length: 22 }, (_, i) => {
  const minutes = 660 + i * 30;
  return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
});
// Tashkent uses UTC+05:00. Store calendar dates and times in that local time.
export function localDate(offset = 0, now = Date.now()) {
  return new Date(now + 5 * 3600000 + offset * 86400000).toISOString().slice(0, 10);
}
export function slotMillis(slot: Pick<Slot, 'date' | 'time'>) {
  return new Date(slot.date + 'T' + slot.time + ':00+05:00').getTime();
}
export function freeTable(slot: Slot, bookings: Booking[]): Table | undefined {
  if (!Number.isInteger(slot.guests) || slot.guests < 1 || !times.includes(slot.time) || !Number.isFinite(slotMillis(slot))) return undefined;
  const start = slotMillis(slot);
  return tables.find(table => table.seats >= slot.guests && !bookings.some(booking => {
    if (booking.status === 'cancelled' || booking.tableNumber !== table.number) return false;
    const other = slotMillis(booking);
    return start < other + 90 * 60000 && other < start + 90 * 60000;
  }));
}
export function nextAvailable(slot: Slot, bookings: Booking[], now = Date.now()): Slot | undefined {
  const base = new Date(slot.date + 'T12:00:00Z').getTime();
  if (!Number.isFinite(base)) return undefined;
  for (let day = 0; day < 14; day++) {
    for (const time of times) {
      // Start at or after the requested slot, within the next 14 days.
      const candidate = { date: new Date(base + day * 86400000).toISOString().slice(0, 10), time, guests: slot.guests };
      if (candidate.date > localDate(13, now)) return undefined;
      if (slotMillis(candidate) >= slotMillis(slot) && slotMillis(candidate) > now && freeTable(candidate, bookings)) return candidate;
    }
  }
  return undefined;
}
export function validContact(customer: Customer) {
  return customer.name.trim().length >= 2 && customer.phone.replace(/\D/g, '').length >= 9;
}
export function orderTotal(items: OrderItem[]) {
  return items.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
}
export function canPreOrder(slot: Slot, now = Date.now()) {
  return slotMillis(slot) - now >= 2 * 60 * 60000;
}
export function cookingStart(slot: Slot, items: OrderItem[]) {
  const minutes = Math.max(0, ...items.map(line => line.item.prepMinutes));
  return new Date(slotMillis(slot) - minutes * 60000).toISOString();
}
export function createBooking(draft: BookingDraft, items: OrderItem[], bookings: Booking[], id: string, now = Date.now()):
  { booking: Booking; error?: never } | { error: string; booking?: never } {
  if (!validContact(draft.customer) || slotMillis(draft) <= now) return { error: 'Please choose a valid future booking.' };
  if (items.some(line => !Number.isInteger(line.quantity) || line.quantity < 1)) return { error: 'Check dish quantities.' };
  if (items.length && !canPreOrder(draft, now)) return { error: 'Pre-orders must be placed at least two hours before arrival.' };
  const table = freeTable(draft, bookings);
  if (!table) return { error: 'This time is no longer available. Please choose another time.' };
  const booking: Booking = { ...draft, tableNumber: table.number, id, status: 'confirmed' };
  if (items.length) booking.preOrder = { items, startCookingAt: cookingStart(draft, items) };
  return { booking };
}
