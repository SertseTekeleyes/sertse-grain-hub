# Sertse Grain Trading Hub — Fixed Hosting Package (v2026.12.20.3)

Fixes included:
1. **Removed stray/duplicate JavaScript text** that rendered below `</body>` in `index.html`.
2. **Unified Firestore Sync (`upsert_doc` + `delete_doc`)**:
   - Brokers (add, edit, inactive, permanent delete, lots, splits, deposits, profit settlement, cycle archive/revert, notes) now sync to Firestore just like sales & purchases.
   - Credits, Baltina batches, and Returns edits/additions also queue and sync to Firestore.
3. **Deploy**:
   ```bash
   firebase deploy --only hosting
   ```
