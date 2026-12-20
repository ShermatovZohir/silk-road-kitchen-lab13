# Validation results

## Automated checks
- TypeScript: `npx tsc --noEmit` passed.
- Booking tests: `node tests/booking.mjs` passed.
- Expo exports for web, Android and iOS passed.

## Browser walkthrough
The mobile-sized web app was checked in Chrome. The walkthrough opened menu details,
entered a future booking, added one Plov and two Achichuk, and verified the 115 000 UZS total.
It confirmed the booking, checked the kitchen queue, reloaded the page to check persistence,
cancelled the booking and checked that the queue was empty.

## Limits
Android and iPhone bundles were generated successfully. Physical devices and Expo Go
were not tested. The kitchen queue and bookings are stored locally on one device.
The design drawings are digital. The assignment requests photographs of hand-drawn work.

The dependency audit reported three moderate findings in the Expo dependency tree.
No forced dependency downgrade was applied.
