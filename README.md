# OTENTIC MEGA APARTMENT — Abuja

A mobile-first apartment website and dashboard starter for Otentic Mega Apartment, Apo Resettlement, Abuja.

## Run locally

Serve the folder with `python3 -m http.server 4173`, then open `http://localhost:4173/`. The public website links to the staff portal at `/admin.html`.

## Staff authentication — important

The staff portal is gated by Firebase Authentication, but the project has no Firebase project configured yet. To enable sign-in, configure the Firebase web app in `admin-auth.js`, enable Email/Password sign-in, and provision staff accounts through a trusted administrative process. Do not add passwords, login credentials, private keys, or service-account files to this repository—not even under a hidden filename. Passwords must be handled by the identity provider, not stored by this site.

Firebase client configuration is not a password or service secret. It identifies the web app and is visible in the browser. Restrict the Firebase project with appropriate authorized domains, authentication settings, database rules and server-side authorization. The current static dashboard's browser-local data and role display are not secure for real guest or payment information; a backend with enforceable roles is required for production.

## Current limitations before accepting real bookings

- Booking enquiries are stored in the visitor's browser only; they do not reach reception or reserve inventory.
- Dashboard data is in localStorage and does not synchronize between devices.
- Live room availability, payment processing, notifications and role-based permissions require a secure server/database integration.
- Current room prices and specifications are placeholders; confirm these with management.
- The small number of Unsplash images on the public site are illustrative, not verified property photographs. Replace them with property-approved images before launch.
- Verify reviews and amenity details with the property before publication.

## Property details supplied

Plot 3541, Apo Resettlement, Zone E Extension (by Arab Street), Abuja. Contact: 0906 536 4434.
