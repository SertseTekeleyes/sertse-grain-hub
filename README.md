# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.69-ledger-guard-device-audit`
Project ID: `sertse-grain-hub`

## Fixes Included in v69
1. **Inventory Delete Guard:** `deleteInventoryGrain()` blocks direct deletion if linked to current `customerCredits`, `supplierCredits`, `sales`, `purchases`, `returns`, `baltinaBatches`, or `brokers` — while keeping `oldCredits` standalone.
2. **Horizontal Table Layout:** Preserved horizontal scrolling and `white-space: nowrap` so labels stay side-by-side cleanly.
3. **Same-Name Credit Merging:** `adjustLinkedCredit()` merges duplicate accounts with the same name so items stay together.
4. **Device ID & User Audit Trail:** Stamps `deviceId`, `deviceName`, `actorRole`, and `actorEmail` on sales, purchases, and logs.
5. **CSV Backup & Item Details:** Preserves `itemsJson`, `lotsJson`, and `depositsJson` across export and import.
