# Sertse Grain Trading Hub — Fixed Hosting Package (v2026.12.20.4)

## What was fixed
1. **Broker & Global State Sync Fix (`window.state` / `window.selectedBrokerId`)**:
   - Previously, `let state = loadState();` and `let isOwnerLoggedIn`, `let currentAccountRole`, `let currentAccountEmail`, `let selectedBrokerId` were lexical globals not attached to `window`. As a result, `firebase.js` (an ES module) could not read or write them (`typeof window.state !== "undefined"` was always `false`), causing broker saves, deletes, and auth role updates to fail to sync or be overwritten on refresh.
   - Added `Object.defineProperty(window, ...)` bridges for `state`, `selectedBrokerId`, `isOwnerLoggedIn`, `currentAccountRole`, and `currentAccountEmail` so both `index.html` and `firebase.js` share the exact same live state.
2. **Removed stray comment/text artifacts** and bumped cache-busting versions (`v=2026.12.20.4`).
3. **Deploy**:
   ```bash
   firebase deploy --only hosting
   ```
