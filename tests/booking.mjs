import assert from 'node:assert/strict';
import { freeTable, nextAvailable, slotMillis, validContact, orderTotal, cookingStart, canPreOrder, createBooking } from '../src/data/booking.ts';

const slot = { date: '2026-12-25', time: '19:00', guests: 4 };
const booking = { ...slot, id: 'A', tableNumber: 2, status: 'confirmed', customer: { name: 'Ali', phone: '123456789' } };
assert.equal(freeTable(slot, [])?.number, 2);
assert.equal(freeTable(slot, [booking])?.number, 3);
assert.equal(freeTable({ ...slot, time: '20:00' }, [booking])?.number, 3);
assert.equal(freeTable({ ...slot, time: '20:30' }, [booking])?.number, 2);
assert.equal(freeTable(slot, [{ ...booking, status: 'cancelled' }])?.number, 2);
assert.equal(freeTable({ ...slot, guests: 9 }, []), undefined);
assert.equal(freeTable({ ...slot, guests: 0 }, []), undefined);
assert.equal(freeTable({ ...slot, time: '03:00' }, []), undefined);
assert.equal(slotMillis(slot), Date.parse('2026-12-25T14:00:00Z'));
assert.equal(validContact({ name: 'Ali', phone: '+998 90 123 45 67' }), true);
assert.equal(validContact({ name: '', phone: '12' }), false);
const full = [2, 3, 4, 5].map(tableNumber => ({ ...booking, tableNumber }));
assert.equal(freeTable(slot, full), undefined);
assert.equal(nextAvailable(slot, full, Date.parse('2026-12-25T12:00:00Z'))?.time, '20:30');
const items = [
  { item: { id: 'plov', price: 65000, prepMinutes: 60 }, quantity: 1 },
  { item: { id: 'salad', price: 25000, prepMinutes: 15 }, quantity: 2 },
];
const now = Date.parse('2026-12-25T12:00:00Z');
assert.equal(orderTotal(items), 115000);
assert.equal(cookingStart(slot, items), '2026-12-25T13:00:00.000Z');
assert.equal(canPreOrder(slot, now), true);
assert.equal(canPreOrder(slot, now + 1), false);
assert.equal(createBooking(booking, items, [], 'B', now).booking?.preOrder?.items.length, 2);
assert.ok(createBooking(booking, items, [], 'B', now + 1).error);
assert.ok(createBooking(booking, [], [], 'B', now + 1).booking);
assert.ok(createBooking(booking, items, full, 'B', now).error);
assert.ok(createBooking(booking, [{ ...items[0], quantity: 0 }], [], 'B', now).error);
console.log('Booking checks passed');
