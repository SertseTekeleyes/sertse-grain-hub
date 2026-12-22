# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.22.34-fixed-all`  
Project ID: `sertse-grain-hub`

## Overview
A Firebase-hosted web application for grain trading operations:
- **Dashboard**: Sales, purchases, realized P/L, broker P/L, credit exposure, and interactive charts (hover/touch tooltips + date-range filters).
- **POS (ሽያጭ)**: Auto-updates selling price when switching grains, tracks cash/partial/credit sales, and generates printable/PDF receipts.
- **Purchases (ግዢ)**: Supports adding new grains or merging into existing `(name + origin)` entries.
- **Inventory (ክምችት)**: Groups grains by base category (e.g., ጤፍ) with an inner table showing origin, stock, buy/sell price, and actions.
- **Credits & Old Credits (ዱቤዎች)**: Separate tracking for customer credits, supplier credits, legacy/old credits, partial/full settlements, and CSV import.
- **Brokers (ደላላ)**: Per-broker tabs, lot splitting, deposits, profit settlement, cycle archiving, and revert.
- **Baltina & Returns (ባልትና & ተመላሽ)**: Processing batches and return adjustments.
- **Backup & Restore**: Full multi-section Excel-compatible CSV backup/restore and JSON backup/restore.

## Files Included
- `index.html` — Main application UI and logic.
- `firebase.js` — Firebase Modular SDK (`10.14.1`) Auth & Firestore sync bridge.
- `firebase.json` — Firebase Hosting config, security headers (CSP, HSTS, X-Frame-Options, etc.), and ignored files.
- `firestore.rules` — Firestore security rules (`isOwner` requires `sertsetekeleyes@gmail.com` and `email_verified == true`).
- `SECURITY_AUDIT.md` — Security audit summary.
- `README.md` — This documentation file.

## Deployment Steps
1. Upload `index.html`, `firebase.js`, `firebase.json`, `firestore.rules`, and `README.md` to GitHub (`main` branch).
2. Wait for GitHub Actions to finish deploying to Firebase Hosting.
3. Publish `firestore.rules` in **Firebase Console → Firestore Database → Rules**.
4. Open `https://sertse-grain-hub.web.app` with a hard refresh (`Ctrl + Shift + R` or Incognito).
