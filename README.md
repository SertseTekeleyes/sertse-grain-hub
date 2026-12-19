# Sertse Grain Trading Hub — Clean Hosting Package

This package fixes the browser history / stale cache issue for deployed clients:

1. **No-Cache HTML & Firebase Bridge (`firebase.json`)**:
   - `index.html` and `firebase.js` are served with `no-cache` so browsers always fetch the latest entry point.
   - Versioned module import (`./firebase.js?v=2026.12.19.1`) avoids stale JS caching.
2. **Legacy Cache Cleanup**:
   - Unregisters any stale Service Workers and clears old Cache Storage entries on load without wiping user data (`grain_trade_hub_v3` / Firestore).
3. **Deploy**:
   ```bash
   firebase deploy --only hosting
   ```
