# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.59-login-restored-clean`
Project ID: `sertse-grain-hub`

## What Was Fixed
- Restored the exact working login/auth block (`defaultAssistantPerms`, `AuthAdapter`, `updateRoleUI`, `submitSettingsLogin`, `logoutOwner`, `showLoginGate`, `hideLoginGate`, `submitGateLogin`, `openChangeOwnerPinModal`, `saveNewOwnerPin`, `renderOwnerActions`) and sync helpers (`HUB_COLS`, `getDeviceId`, `queueUpsert`, `queueDeleteDoc`, `flushSyncQueue`, `applyFirebaseSnapshot`) from `index_16.html` into `index.html`.
- Fixed the `addLog` closing brace syntax error.
- Kept Device ID/Name audit logging, `revertByDeviceId()`, bilingual AM/EN UI, tactile button feedback, `firestore.rules`, and `firebase.json` intact.
