# Sertse Grain Trading Hub — Login Gate Refresh Fix & Opening Credit Grain Details (v2026.12.22.24-fixed)

## What's Fixed & Added
1. **Login Gate Required on Refresh (`firebase.js` & `index.html`)**:
   - Stopped `onAuthStateChanged` from automatically calling `hideLoginGate()` when the page loads/refreshes.
   - Set `autocomplete="off"` on `#gate-login-form` and `autocomplete="new-password"` on `#gate-pin` so browsers do not silently auto-fill and skip password entry on refresh.
2. **Grain Type & Quantity in Opening/Old Credit Modal (`openAddCreditModal`)**:
   - Added a **የእህል አይነት / ዝርዝር** dropdown listing all existing grains from Inventory plus a **➕ ሌላ እህል አይነት ጻፍ...** custom input.
   - Added an optional **ብዛት በኩንታል** field (stored on the credit item without modifying Inventory, Sales, or Purchases).
