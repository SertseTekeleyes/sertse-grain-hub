# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.48-instant-delete-sync`  
Project ID: `sertse-grain-hub`

## Included Files
- `index.html`: Single-file web app (Dashboard, POS, Purchases, Returns, Baltina, Inventory, Credits & Legacy/Old Credits, Brokers, Logs, Settings, AM/EN i18n, Print/PDF previews, CSV/JSON backups).
- `firebase.js`: Firebase Modular SDK v10 (`10.14.1`) Auth + Firestore snapshot pull & real-time listener bridge.
- `firebase.json`: Hosting security/cache headers + Firestore `rules` and `indexes` wiring.
- `firestore.rules`: Role-based security rules (verified owner `sertsetekeleyes@gmail.com` + authenticated collection access).
- `firestore.indexes.json`: Firestore composite index configuration.
- `SECURITY_AUDIT.md`: Security notes and deployment checklist.

## Key Features & Fixes
- **Ethiopian Calendar**: Accurate leap-boundary calculation (`isGregLeap(gyBase + 1)`).
- **Credits & Legacy/Old Credits**: Same-person merging, unpaid-first/latest-updated sorting, and per-date `rowspan` grouping (`ቀን` vs `የእህል ዝርዝር`).
- **Horizontal Tables**: `white-space: nowrap` and smooth touch scrolling across tables.
- **Search & Filter CSV Export**: Search and export support on Sales, Purchases, Inventory, and Credits.
- **Cross-Device Sync**: Pulls Firestore snapshot on sign-in and subscribes to live collection updates with ID/grain deduplication.

## Deployment
1. Upload `index.html`, `firebase.js`, `firebase.json`, `firestore.rules`, `firestore.indexes.json`, and `README.md` to GitHub (`main`).
2. Publish `firestore.rules` in Firebase Console -> **Firestore Database -> Rules** (or run `firebase deploy`).
3. Confirm `sertsetekeleyes@gmail.com` is verified in Firebase Authentication.
4. Open `https://sertse-grain-hub.web.app` with hard refresh (`Ctrl + Shift + R` / Incognito) and sign in on each device.


## Online-Only Mode (`2026.12.25.48-instant-delete-sync`)
- Business state is **not** persisted to `localStorage`.
- `mergeRemoteCollection` uses Firestore documents exclusively (no offline/stale cache overlay).
- Operations require an active internet connection and Firebase Auth session.
