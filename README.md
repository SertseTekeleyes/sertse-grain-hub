# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.55-unified-online-clean`  
Project ID: `sertse-grain-hub`

## Highlights
- **Firebase Auth + Direct Firestore Sync:** Uses `deleteDoc` (raw + sanitized ID) and `writeBatch`, surfacing exact Firebase Auth error codes.
- **Device ID & Device Name Audit + Revert:** Every log and mutation stamps `deviceId`, `deviceName`, `actorRole`, `actorEmail`, and `updatedAtIso`; Owner can revert changes by `deviceId` from Logs.
- **Full AM/EN Bilingual UI:** Translates navigation, cards, headers, grain names, party labels, and statuses.
- **Preserved Security Config:** Keeps `firestore.rules` (`email_verified == true` + allowlists + deny-all) and `firebase.json` (CSP, HSTS, X-Frame-Options, cache headers).
