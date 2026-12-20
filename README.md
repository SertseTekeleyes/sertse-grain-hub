# Sertse Grain Trading Hub — Updated Deploy Package (v2026.12.20.2)

## What Was Fixed
1. **Real Firestore Delete Sync (`firebase.js`)**:
   - Added `delete_doc` handling inside `FirebaseSyncBridge.pushOp` so deleting sales, purchases, grains, baltina batches, returns, credits, brokers, or assistants actually deletes the Firestore document via `batch.delete(...)`.
   - Snapshot pushes skip tombstoned IDs (`deletedIds`) so deleted items never reappear on other devices.
2. **Duplicate Wrapper Fix (`index.html`)**:
   - Removed the broken duplicate `wrapConfirmDelete('deleteCreditAccount', null, ...)` line so credit account deletion queues the right collection (`customerCredits` or `supplierCredits`).
3. **Cache Busting (`firebase.json` + `?v=2026.12.20.2`)**:
   - `index.html` and `firebase.js` are served with `no-cache`, and the module import version is bumped to `2026.12.20.2`.

## Deploy
```bash
firebase deploy --only hosting
```
