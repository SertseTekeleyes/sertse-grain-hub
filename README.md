# Sertse Grain Trading Hub — Reciprocal Purchase/Inventory & Charts Package (v2026.12.20.8)

## What is fixed
1. **Live Canvas Charts**:
   - `renderDashboardChart` now draws daily Sales vs Purchases bars on `#pl-canvas`.
   - `renderBrokerProfitChart` now draws profit/loss bars per broker on `#broker-pl-canvas`.
2. **Reciprocal Purchase <-> Inventory Sync**:
   - Submitting a purchase updates/creates the grain in Inventory, reconciles stock, and pushes both `grains` and `purchases` to Firestore.
   - Selecting an existing grain in Purchases auto-fills its buy/sell prices and origin from Inventory.
   - Each Inventory card shows its linked Purchase History and a quick button to jump to Purchases with that grain selected.
