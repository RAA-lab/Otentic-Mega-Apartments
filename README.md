# Otentic Mega Apartment — Abuja

A mobile-first hotel apartment website and operations dashboard for **Otentic Mega Apartment**, Apo Resettlement, Abuja.

## Pages

- `index.html` — public hotel website
- `admin.html` — operations dashboard
- `styles.css` — shared responsive styling
- `app.js` — guest booking interactions
- `admin.js` — dashboard demo data and local booking management

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 4173
```

Then visit:

- Website: http://localhost:4173/
- Dashboard: http://localhost:4173/admin.html

## Starter limitations

This is a frontend demo. Bookings, room status, payments and settings are stored in browser `localStorage`; they are not synchronized between devices. Photography uses representative Unsplash images and must be replaced with verified property photos before launch.

Before production:

1. Connect a database and authentication.
2. Add server-side availability and payment processing.
3. Replace sample names, rates and gallery images with confirmed property data.
4. Confirm check-in/out, cancellation and pet policies.
5. Add verified Google reviews and a real Google Place embed.
6. Configure HTTPS and a custom domain.

## Property details included

- Plot 3541, Apo Resettlement, Zone E Extension (by Arab Street), Abuja
- Phone: 0906 536 4434
- Advertised 24-hour power, Wi-Fi, AC, kitchen/bar, TV, washer, parking and laundry
- Pet-friendly status is only a travel-directory listing and should be confirmed directly
