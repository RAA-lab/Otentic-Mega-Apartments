# OTENTIC MEGA APARTMENT — Abuja

A mobile-first property website and browser-based dashboard starter for Otentic Mega Apartment, Apo Resettlement, Abuja.

## Run locally

Serve the folder with `python3 -m http.server 4173`, then open `http://localhost:4173/`. The staff portal is linked from the public website footer at `/admin.html`.

## Staff sign-in setup

The admin portal uses Firebase Authentication (Email/Password) as its sign-in gate. To enable it, create a Firebase project and web app, enable Email/Password sign-in, create staff accounts in Firebase Console, add the Firebase web app configuration to `admin-auth.js`, and authorize the hosted domain. There is no public sign-up form.

Firebase web configuration is public client configuration. Never put service-account credentials in client files or this repository.

## Production readiness and honest scope

The public booking flow currently saves enquiries in the visitor's browser only. It does not notify the hotel or reserve inventory. The dashboard's records use browser `localStorage`, do not synchronize across devices and do not have server-enforced staff roles. Do not enter real guest, payment or staff data until a protected database and authorization rules are connected.

Before taking live bookings, integrate server-side availability, a secure database, staff roles/permissions, transactional notifications, and a compliant payment provider. Confirm prices, room specifications, policies and amenities with management. The current gallery imagery is illustrative—not property photography—and should be replaced with images approved by the property. Google rating information shown on the site was provided as 4.5 from 10 reviews; verify it before launch.

## Property details supplied

- Plot 3541, Apo Resettlement, Zone E Extension (by Arab Street), Abuja
- Phone: 0906 536 4434
- Listed facilities include power backup, Wi-Fi, air conditioning, kitchen/bar area, TV, washer, parking and laundry. Confirm details and policies with management.
