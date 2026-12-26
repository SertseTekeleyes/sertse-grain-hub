# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.26.71-clean-csv-strict-party-en`
Project ID: `sertse-grain-hub`

## Fixes Included in v71
1. **Clean Human-Readable CSV Backup & Restore:** Exports `GRAINS`, `SALES`, `PURCHASES`, `CREDITS`, `OLD_CREDITS`, `BROKER_LOTS`, `BROKER_DEPOSITS`, `BALTINA`, and `RETURNS` with UTF-8 BOM and zero raw JSON blobs; `importUnifiedBackup()` reconstructs multi-day same-name credits and broker records cleanly.
2. **Strict Prefix Party Auto-Fill:** `onOldCreditPartyInput()` clears stale phone numbers when typing a non-matching name (e.g. `A` -> `AZ`).
3. **Full English / Amharic Card & Form Labels:** Translates Baltina, Purchases, Credits, Brokers, and table headers cleanly.
4. **Clean, Hardened Bundle:** Single copy of each file, no unused scripts, and Firebase Auth/Firestore rules enforced.
