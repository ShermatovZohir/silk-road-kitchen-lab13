# Silk Road Kitchen

A mobile restaurant booking demonstration built with Expo, React Native and TypeScript.
Guests can browse dishes, book a table, add a pre-order and review or cancel bookings.
The local kitchen queue shows confirmed orders and when cooking should start.

## Run

1. Install Node.js LTS and Git.
2. Run `npm install` in this folder.
3. Run `npx expo start`.
4. Scan the QR code with Expo Go, or press W to open the web version.

## Try the booking flow

1. On Home, select **Book a table**.
2. Enter a name and phone number. Select a future Friday at 19:00 for four guests.
3. Check availability and continue to the pre-order.
4. Add one Plov and two Achichuk. The total should be 115 000 UZS.
5. Confirm. The reference, table and order appear on the confirmation screen.
6. Open My Bookings and Kitchen queue (demo) to review the order.
7. Cancel the booking in My Bookings to release the table and remove it from the queue.

Bookings are saved on the current device. The demo has no shared server or live restaurant integration.
Pre-orders close two hours before arrival. Table-only bookings remain available until the slot starts.
Tables are reserved for 90 minutes. Times are in Tashkent time.

## Checks

- `npx tsc --noEmit`
- `node tests/booking.mjs` (Node.js 22.6 or newer)
- `npx expo export --platform web`
- `npx expo export --platform android --platform ios`

## Design and specifications

- `docs/wireframes/` contains digital wireframes and the user flow.
- `docs/uml/` contains the class and sequence diagrams.
- [Home screen screenshot](docs/screenshots/home.png) shows the app in a mobile-sized browser.
- `specs/` contains the mission, stack, roadmap and feature plans, requirements and validation checklists.

The drawings are digital recreations. The assignment requests photographs of hand-drawn work.
If the instructor requires those photographs, replace or supplement the drawings with your own photos.

## Photo credits

The demo uses illustrative photographs from Unsplash under the [Unsplash License](https://unsplash.com/license).
The photographs do not depict the actual restaurant or necessarily its exact dishes.

- [Restaurant](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4)
- [Plov by Otabek Xatipov](https://unsplash.com/photos/a-plate-of-food-with-meat-rice-and-tomatoes-a85Px4ZCSK4)
- [Salad by Deliberate Directions](https://unsplash.com/photos/tomatoes-and-cucumbers-sit-in-a-wooden-bowl-znyiiCqf6kc)
- [Samsa and flatbread by Far Chinberdiev](https://unsplash.com/photos/freshly-baked-flatbread-and-savory-pastries-in-a-basket-jrzUHBf0IUI)
