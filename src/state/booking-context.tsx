import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import type { Booking, BookingDraft } from '../data/booking';

type BookingState = {
  draft: BookingDraft | null;
  setDraft: (draft: BookingDraft | null) => void;
  bookings: Booking[];
  setBookings: Dispatch<SetStateAction<Booking[]>>;
};
const Context = createContext<BookingState | null>(null);
export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  return <Context.Provider value={{ draft, setDraft, bookings, setBookings }}>{children}</Context.Provider>;
}
export function useBookings() {
  const value = useContext(Context);
  if (!value) throw new Error('BookingProvider is required');
  return value;
}
