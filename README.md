# Sertse Grain Trading Hub — Strict Stock & Linked Ledger Package (v2026.12.20.6)

## What changed
1. **No Negative Stock / No Override on Sales**:
   - `submitSale` strictly blocks sales exceeding available grain stock and reports the exact available quantity.
   - `saveSaleEdits` also blocks edits that would push stock below zero.
   - `getGrainAvailableStockKg` clamps stock at `>= 0`.
2. **Referential Integrity on Inventory Delete**:
   - Deleting a grain from Inventory is blocked if it is referenced by any sale, purchase, broker lot (active or archived), baltina batch, or return.
3. **Full Linked Ledger Sync**:
   - Sales, purchases, broker lots, baltina batches, returns, and credits remain linked with Firestore `upsert_doc` and `delete_doc` sync.
