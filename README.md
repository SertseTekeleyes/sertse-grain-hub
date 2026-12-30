# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.30.83-oldcredit-login-fix`
Project ID: `sertse-grain-hub`

## Updates in v83
- **Fixed First-Attempt Login Bug (`firebase.js`):**
  - Resolved the race condition where `onAuthStateChanged` fired before `sessionStorage` was set during `signInWithEmailAndPassword`, which previously cleared the password on the first try. Login now succeeds immediately on the first valid attempt.
  - Loads saved metadata (`hub_meta/app_settings`) on owner login so custom banks and saved Old Credit grain names persist across reloads and devices.
- **Upgraded Old Credits (`የድሮ ዱቤ`):**
  - **Prior / Opening Balance (`ማይነስ`):** Added a dedicated `የድሮ ቀሪ ሂሳብ / ማይነስ (ብር)` field for recording unitemized prior balances (standalone or combined with grain items).
  - **Multiple Partial Payments with Ethiopian Date & Bank Selector:** Both the Old Credit form and the `💵 ክፈል` modal support multiple installment payments with Ethiopian calendar dates, amount (ETB), full Ethiopian banks list + Cash + custom bank creation (`➕ አዲስ ባንክ ጨምር...`), and payment history table.
  - **Auto-Saved Reusable Grain Names:** Custom grain names typed in Old Credits (e.g. `ባቄላ`) are automatically saved and appear directly in the dropdown for future Old Credit entries.
