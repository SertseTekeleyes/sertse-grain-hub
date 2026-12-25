# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.54-restored-audit-pack`  
Project ID: `sertse-grain-hub`

## Included Files
- `index.html`: Single-file web app (Dashboard, POS, Purchases, Returns, Baltina, Inventory, Credits & Legacy/Old Credits, Brokers, Logs, Settings, AM/EN i18n, Print/PDF previews, CSV/JSON backups).
- `firebase.js`: Firebase Modular SDK v10 (`10.14.1`) Auth + Firestore direct `deleteDoc` / `writeBatch` + snapshot pull & real-time listener bridge.
- `firebase.json`: Hosting security/cache headers (CSP, HSTS, X-Frame-Options) + Firestore `rules` and `indexes` wiring.
- `firestore.rules`: Role-based security rules (verified owner `sertsetekeleyes@gmail.com` with `email_verified == true` + collection allowlists).
- `firestore.indexes.json`: Firestore composite index configuration.
- `SECURITY_AUDIT.md`: Security notes and deployment checklist.

## Deployment
1. Extract `sertse-grain-hub-v2026.12.25.54-restored-audit-pack.zip` and upload all files to GitHub (`main`).
2. Publish `firestore.rules` in Firebase Console -> **Firestore Database -> Rules** (or run `firebase deploy --only firestore:rules`).
3. Confirm `sertsetekeleyes@gmail.com` is verified in Firebase Authentication.
4. Open `https://sertse-grain-hub.web.app` with hard refresh and sign in.
