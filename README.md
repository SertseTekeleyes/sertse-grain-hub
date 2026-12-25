# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.53-auth-fix`  
Project ID: `sertse-grain-hub`

## What's Fixed in `2026.12.25.53-auth-fix`
- **Firebase Auth Login Fix:** Surfaces exact Firebase Auth error codes (`invalid-credential`, `wrong-password`, `too-many-requests`, `network-request-failed`) instead of swallowing them.
- **Owner Email Pre-fill:** Automatically fills `sertsetekeleyes@gmail.com` when `owner` is selected on the login gate.
- **Full Bilingual (AM / EN) UI & Data:** Navigation, cards, table headers, grain names, party labels, and statuses translate cleanly.
- **Device ID & Audit Trail:** Attaches `deviceId`, `deviceLabel`, `actorRole`, `actorEmail`, and `updatedAtIso` on logs and mutations.
