# Sertse Grain Trading Hub — Dedicated Old Credits Ledger (v2026.12.22.25-fixed)

## What's New
- Renamed the credit button strictly to **`➕ የድሮ ዱቤ`**.
- **Separate `state.oldCredits` Storage & Table**: Added a dedicated **`🕰️ የድሮ ዱቤዎች መዝገብ`** section inside **📒 ዱቤዎች** and a separate `oldCredits` Firestore collection in `firebase.js`. Old credits never touch Inventory, Sales, Purchases, or new sales/purchase credit accounts.
- **Multi-Item Old Credit Modal (`openOldCreditModal`)**:
  - Adjustable Ethiopian date picker (`ቀን`).
  - Add/remove multiple grain items (`+ እህል ጨምር`) with grain dropdown (plus custom input), quantity (`ብዛት (ኩ)`), and purchase price per quintal (`የተገዛበት ዋጋ / ኩ`).
  - Live calculation of **ጠቅላላ**, **የተከፈለ**, and **ቀሪ ያልተከፈለ**.
  - Dedicated **👁️ View/Print Preview**, **✏️ Edit**, and **🗑️ Delete** actions on every row.
- **CSV Import**: Imported old credits are now saved directly into `oldCredits` as well.
