# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.31.86-multi-pur-sale-credits-edit`
Project ID: `sertse-grain-hub`

## Updates in v86
- **Multi-Grain Entry in BOTH Sales (`ሽያጭ`) and Purchases (`ግዢ`):**
  - Added `➕ ሌላ እህል ጨምር (Add to List)` and a live item cart in both POS (`#sale-form`) and Purchases (`#purchase-form`) so you can record multiple grains for one customer/supplier in a single submission.
  - Removed blocking HTML `required` attributes from qty/price inputs when items are in the cart, with clean JS validation and live combined totals.
- **Active Credits (`ዱቤዎች`) Upgraded to Match Old Credits Style:**
  - Merged rows (`rowspan`) by person, grouped by exact Ethiopian date (same-day items combined on one line; different dates shown on separate sub-rows).
  - Added `💵 ክፈል` payment modal with Ethiopian date, full Ethiopian banks list + Cash + custom bank (`➕ አዲስ ባንክ ጨምር...`), reference/FT, and payment history.
  - Upgraded `✏️` Edit modal (`openEditCreditModal`) to properly edit grain items (date, grain, qty, amount, add/remove) AND payment records (date, bank, amount, ref, add/remove).
  - Added `👁️` Preview & Print/PDF export plus merged-cell Excel export (`5-ዱቤዎች (Credits)`).
- **Ethiopian Year Picker Starts at `2017 ዓ.ም`:**
  - Removed 1980s–2016 years from `mountEthDatePicker()`; all date pickers start cleanly at `2017 ዓ.ም`.
- **First-Attempt Login & Metadata Sync (`firebase.js`):**
  - Included `_isSigningIn` race-condition fix and `hub_meta/app_settings` loading on login.
