# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.30.84-year-oc-fastlogin`
Project ID: `sertse-grain-hub`

## Updates in v84
- **Full Ethiopian Year Picker Range:** Expanded the year dropdown in `mountEthDatePicker()` from `1980 ዓ.ም` up to `2035+ ዓ.ም` so any past or future year (1990s, 2000s, 2022, etc.) can be selected easily.
- **Smart Old Credit Opening Balance (`ማይነስ`):** When adding a new Old Credit entry for a person who already has an Old Credit record, the opening balance (`ማይነስ`) input is automatically hidden to prevent duplicate prior balances, allowing you to cleanly add new grain items or payments.
- **Instant Login & Faster Refresh:**
  - Eliminated the login-gate flash on page refresh when an active session exists (`sessionStorage` check on load).
  - Added `enterkeyhint="go"` and instant `Enter`/Next key submission on the password field (`#gate-pin`).
  - Upgraded Firestore real-time UI updates to `requestAnimationFrame` (`scheduleRenderAll`) for smoother, faster rendering.
