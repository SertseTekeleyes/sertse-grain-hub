# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.52-auth-i18n-device`  
Project ID: `sertse-grain-hub`

## What's Fixed in `2026.12.25.52-auth-i18n-device`
- **Full Bilingual (AM / EN) UI & Data:** Switching to `EN` translates navigation, cards, buttons, table headers (`<th>`), grain names, party labels, and statuses.
- **Device ID & Audit Trail on Every Action:** Every log entry, edit, and delete attaches `deviceId`, `deviceLabel` (e.g. `Android/Chrome`, `Windows/Edge`), `actorRole`, `actorEmail`, and `updatedAtIso`.
- **Direct Online-Only Delete & Edit:** Uses `deleteDocAndSync()` and `strictOnlineCommit()` with rapid ping/retry directly to Firestore.
- **Clean Archive:** Duplicate legacy scripts removed and all project files packed together.
