# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.31.87-fix-unpaid-multirow-merged-sales`
Project ID: `sertse-grain-hub`

## Updates in v87
- **Fixed Paid → Unpaid Credit Editing (`ዱቤ` & `የድሮ ዱቤ`):**
  - Fixed a bug in `creditAccountPaid()` and `oldCreditPaid()` where removing all payments (`payments: []`) fell back to the old `paid` value instead of `0`.
  - Updated `saveCreditEdits()` to recalculate `paid`, `isSettled`, and `settledDate` directly from the edited payment list, and added a one-click **`↩️ ያልተከፈለ አድርግ`** button in both Credit Edit and Old Credit Edit modals.
- **Redesigned Multi-Grain Sales (`POS`) & Purchases (`ግዢ`) Forms:**
  - Replaced the clunky cart workflow with a clean, universal **inline multi-row invoice form** (`#sale-rows-wrap` and `#pur-rows-wrap`).
  - Fill Date, Customer/Supplier, Phone, and Payment once at the top; click **`➕ ሌላ እህል ጨምር`** to add rows (`#1`, `#2`, `#3`, `#4`...) with live per-row totals and a combined grand total.
- **Merged Cells (`rowspan`) in Sales & Purchases History Tables:**
  - Multi-grain sales and purchases recorded together (for named customers or `ተራ ደንበኛ`) share a `batchId` and display with **merged Date (`ቀን`) and Customer/Supplier (`ደንበኛ`/`አቅራቢ`) cells**, listing only the individual grain rows cleanly underneath.
