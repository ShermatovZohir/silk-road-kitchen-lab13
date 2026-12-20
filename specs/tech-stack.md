# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Typed data and checks |
| Framework | React Native with Expo | Android, iPhone and web from one project |
| Navigation | Expo Router | File-based screens and tabs |
| Data | TypeScript mock menu and tables | Reproducible local demo without a server |
| Saving | AsyncStorage | Persist bookings on this device across restarts |
| Styling | React Native StyleSheet | Shared accessible controls and consistent spacing |

## Design
Warm cream background, deep green primary buttons and dark text. Buttons are at least
56 logical pixels high with 18-point labels. Use readable prices in UZS and accessible labels.

## Data model
- Customer: name, phone.
- Table: number, seats, availability check.
- Booking: id, customer, table number, date, time, guests, status and optional pre-order.
- PreOrder: one or more OrderItems, total and cooking start time.
- OrderItem: MenuItem and positive quantity, with a subtotal.
- MenuItem: id, name, category, price in UZS, prep minutes and local photo.
- Booking status is requested, confirmed or cancelled.

## Running the app
Install with `npm install`, then run `npx expo start`. Scan with Expo Go or press W for web.
Run `npx tsc --noEmit` for the TypeScript check.

## Limits
Bookings and the kitchen queue are local to one device. No backend, database, authentication,
payments or notification service is included. Example photos and prices are for demonstration.
