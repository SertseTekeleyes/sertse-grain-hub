# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.51-clean-online`  
Project ID: `sertse-grain-hub`

## Included Files
- `index.html`: Clean online-only single-file web app (Dashboard, POS, Purchases, Returns, Baltina, Inventory, Credits & Legacy/Old Credits, Brokers, Logs, Settings, AM/EN i18n, Print/PDF previews, CSV/JSON backups).
- `firebase.js`: Firebase Modular SDK v10 (`10.14.1`) Auth + Firestore direct `deleteDoc` / `writeBatch` + snapshot pull & real-time listener bridge.
- `firebase.json`: Hosting security/cache headers + Firestore `rules` and `indexes` wiring.
- `firestore.rules`: Role-based security rules (verified owner `sertsetekeleyes@gmail.com` + authenticated collection access).
- `firestore.indexes.json`: Firestore composite index configuration.
- `SECURITY_AUDIT.md`: Security notes and deployment checklist.

## Online-Only & Instant Database Delete/Edit
- No offline `syncQueue` buffering for business writes or deletes.
- Every delete calls `deleteDocAndSync()` -> `strictOnlineCommit()` with rapid ping/retry (`350ms`, `800ms`, `1500ms`) directly to Firestore.
- Failed deletes or edits clear local tombstones, pull fresh Firestore state, and show a clear error banner/toast.
- Persistent delete tombstones (`sertse_deleted_ids_v1`) prevent resurrection across 1st, 2nd, and subsequent refreshes until Firestore confirms absence.

## Deployment
1. Extract `sertse-grain-hub-v2026.12.25.51-clean-online.zip` and upload all files to GitHub (`main`).
2. Confirm `firestore.rules` is published in Firebase Console -> **Firestore Database -> Rules**.
3. Open `https://sertse-grain-hub.web.app` with hard refresh and sign in on each device.
