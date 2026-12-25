# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.68-full-ledger-sync`
Project ID: `sertse-grain-hub`

## Fixes Included in v68
1. **Backup Import + Firestore Sync:** `importUnifiedBackup()` now parses both `=== SECTION ===` and legacy CSV backups, links purchases/sales to inventory (`grains`), reconciles stock, renders all views, and pushes the restored snapshot to Firestore.
2. **History-Protected Deletes:** `deleteSale()`, `deletePurchase()`, and `deleteBrokerLot()` block direct deletion when credit, return, or split history exists.
3. **Standalone Old Credits:** `oldCredits` remains completely isolated from inventory, purchases, sales, and brokers.
