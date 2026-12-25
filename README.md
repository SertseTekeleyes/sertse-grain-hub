# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.62-date-and-crud-fixed`
Project ID: `sertse-grain-hub`

## Fixes Applied
- **Ethiopian Date Off-By-One Bug Fixed:** Aligned `gregorianToEthiopianISO` and `ethiopianToGregorianISO` so Enkutatash (1 Meskerem) in Gregorian year `gy` consistently uses `isGregLeap(gy + 1) ? 12 : 11`. Now 2018-01-03 saves and displays as **3 መስከረም 2018 ዓ.ም** (not day 2).
- **Direct Online Firestore Edit & Delete:** `queueUpsert()` and `queueDeleteDoc()` now immediately execute against Cloud Firestore (`FirebaseSyncBridge.pushOp`) and display clear error toasts if Firestore rejects a write/delete (e.g., if the owner account is missing `email_verified == true` or permission rules block it).
