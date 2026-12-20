# Sertse Grain Trading Hub — Complete Sync & Strict Ledger Package (v2026.12.20.7)

## Included fixes
1. **Button-to-Database Save & Queue Flush**:
   - Inventory grain create/edit, Sales, Purchases, Brokers (lots/splits/deposits/cycles/notes), Baltina, Returns, Credits, Assistants, and Settings/PIN updates queue and flush to Firestore.
   - Pending items in `syncQueue` are retried automatically when online and after auth/reload.
2. **Strict Stock & Referential Integrity**:
   - Blocks sales/edits that would cause negative stock; blocks deleting grains referenced by active/archived transactions.
3. **Deploy**:
   - Upload `index.html`, `firebase.js`, `firebase.json`, and `README.md` to GitHub (`main`), then deploy to Firebase Hosting.
