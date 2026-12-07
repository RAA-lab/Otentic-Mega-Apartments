# OTENTIC MEGA APARTMENT — Abuja

Mobile-first hotel website and browser-based operations dashboard for Otentic Mega Apartment, Apo Resettlement, Abuja.

## Run locally

Serve the folder with `python3 -m http.server 4173`, then open `http://localhost:4173/`.
The staff portal is linked from the website footer at `http://localhost:4173/admin.html`.

## Staff sign-in setup

The admin portal uses Firebase Authentication (Email/Password) as its sign-in gate. To enable it:

1. Create a Firebase project and register a web app.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create each manager/receptionist account in Firebase Console; there is intentionally no public sign-up form.
4. Copy the Firebase web app values into `firebaseConfig` in `admin-auth.js`.
5. Add the hosted website domain under Firebase Authentication authorized domains.

Firebase web configuration is public client configuration, not a server secret. Do not put service-account credentials in this repository.

## Important security / functionality limits

The current dashboard is still a frontend demo: its booking/room/payment sample data lives in browser `localStorage`, and staff roles are not enforced. Firebase sign-in gates the page UI but does **not** make local data secure or synchronize it across devices. Do not use it to store real guest, payment, or staff data. Before operating the property, connect a server-side database/API with authenticated authorization rules and role-based permissions, and implement payment processing through a compliant provider. A static-page login gate alone is not production security.

## Property details

- Plot 3541, Apo Resettlement, Zone E Extension (by Arab Street), Abuja
- Phone: 0906 536 4434
- 24-hour power, Wi-Fi, AC, kitchen/bar, TV, washer, parking and laundry are listed amenities; confirm details and policies with management.
- Stock/representative imagery must be replaced with actual property photography before public launch.
