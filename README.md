# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.27.80-charts-clean-security`
Project ID: `sertse-grain-hub`

## Updates in v80
- **Fixed Dashboard Charts (`7d`, `30d`, `1y`, `all`, `custom`):**
  - Pre-populated daily buckets for `7d` and `30d`, and 12-month buckets for `1y`, so switching date ranges visibly and accurately updates the chart timeline and totals.
  - Hardened `normalizeDateISO()` to parse ISO strings, timestamps, `Date` objects, and Firestore Timestamps.
  - Fixed `getBrokerPLInRange()` end-date bounding to `todayISO()`.
- **Bug Fixes & Dead Code Cleanup:**
  - Fixed swapped offline notification labels in `submitSale`, `submitPurchase`, `submitReturn`, and `submitBaltinaBatch`.
  - Removed 8 unused/dead functions from `index.html`.
  - Removed hardcoded default PINs (`1234`/`0000`) from `defaultState()` and updated the `firebase.js` cache-buster query string.
