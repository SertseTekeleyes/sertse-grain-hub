# Sertse Grain Trading Hub — Unified Ledger Package (v2026.12.20.5)

## What is unified now
1. **Single-Source-of-Truth Inventory Ledger**:
   - `stockKg = stockAdjustmentKg + purchases - sales - brokerLots - baltinaRaw + baltinaOut + returnsDelta`
   - Selling deducts stock; buying adds stock; giving a lot to a broker deducts stock.
2. **Edit & Delete Reversal / Re-Sync**:
   - Editing or deleting a **Sale** or **Purchase** automatically recalculates `stockKg`, updates/removes linked `customerCredits` / `supplierCredits`, queues `delete_doc` / `upsert_doc` for Firestore, and syncs connected grain docs.
   - Deleting/editing **Broker lots**, **Baltina batches**, **Returns**, or **Inventory grains** also syncs to Firestore.
3. **Deploy**:
   - Upload `index.html`, `firebase.js`, `firebase.json`, and `README.md` to GitHub (`main`), then run `firebase deploy --only hosting` (or let GitHub Actions deploy).
