import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Booking, BookingDraft } from '../data/booking';

type BookingState = {
  draft: BookingDraft | null;
  setDraft: (draft: BookingDraft | null) => void;
  bookings: Booking[];
  setBookings: Dispatch<SetStateAction<Booking[]>>;
};
const Context = createContext<BookingState | null>(null);
const STORAGE_KEY = 'silk-road-kitchen:bookings:v1';
export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');
  const writes = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (!active) return;
      if (raw) {
        const value: unknown = JSON.parse(raw);
        if (!Array.isArray(value)) throw new Error('Invalid saved bookings');
        setBookings(value as Booking[]);
      }
    }).catch(() => {
      if (active) setStorageError('Saved bookings could not be read. Local saving is disabled for this session.');
    }).finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!loaded || storageError) return;
    writes.current = writes.current.then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings)))
      .catch(() => { setStorageError('Bookings could not be saved on this device.'); });
  }, [bookings, loaded, storageError]);
  if (!loaded) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  return <Context.Provider value={{ draft, setDraft, bookings, setBookings }}>
    {storageError ? <Text accessibilityRole="alert" style={{ color: '#842b19', backgroundColor: '#fff0df', padding: 12 }}>{storageError}</Text> : null}
    {children}
  </Context.Provider>;
}
export function useBookings() {
  const value = useContext(Context);
  if (!value) throw new Error('BookingProvider is required');
  return value;
}
