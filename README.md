# OTENTIC MEGA APARTMENT — Abuja

Responsive hotel apartment website with a front-end operations dashboard demo.

## Run

Serve the repository root with `python3 -m http.server 4173`, then visit `http://localhost:4173/`.

## Admin sign-in setup

The dashboard page requires Firebase Email/Password authentication. Configure the web app values in `admin-auth.js`, enable the Email/Password provider in Firebase, and create staff identities through Firebase Console or a trusted administrative service. There is deliberately no public sign-up form and no password file. **Never store passwords, credentials, API private keys, or service-account files in Git—even as hidden files.**

## Current dashboard capabilities and limits

After successful Firebase sign-in, the dashboard demo supports local room and booking CRUD, booking status actions, a monthly availability view, guest/message lists, manual payment records, promo codes, basic reports, homepage/gallery/review editing, staff directory records, and property settings.

This is not yet a production booking system: data is stored in the signed-in browser's `localStorage`, so it does not synchronize between devices and can be changed by the browser user. The staff directory does not create identity-provider accounts; role labels do not enforce permissions. Do not enter real guest, payment, or staff data until a protected database/API and server-enforced role authorization are connected. Live payment processing, automatic message delivery, and true inventory availability also need integrations.

## Property details

Plot 3541, Apo Resettlement, Zone E Extension (by Arab Street), Abuja. Phone: 0906 536 4434. Confirm rates, amenities and policies with management. Website imagery is illustrative; replace with property-approved photographs before production.
