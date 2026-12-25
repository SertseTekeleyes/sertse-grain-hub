# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.60-online-live-fixed`
Project ID: `sertse-grain-hub`

## What Was Fixed
- **100% Online-Only Firestore Sync:** Login (`submitGateLogin`) now authenticates directly with Firebase Auth, immediately calls `loadLiveFromFirestore()` to read live data from Cloud Firestore, and subscribes to real-time updates.
- **Full Feature Preservation:** Restored from `v58` so all bilingual AM/EN UI (`I18N`, `GRAIN_NAME_EN`, `applyTranslations`), Device ID/Name audit logging, `revertByDeviceId()`, clean `addLog`, and `importJsonBackup` remain intact.
