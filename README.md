# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.31.88-fix-credit-unpaid-merged-actions-receipt`
Project ID: `sertse-grain-hub`

## Updates in v88
- **Fixed Credit Edit / View Consistency (`ዱቤ` & `የድሮ ዱቤ`):**
  - Fixed `openEditCreditModal()` and `openOldCreditModal()` so an empty `payments: []` array never falls back to a stale legacy `paid` amount.
  - Updated `buildSmartReportHtml()` to use `creditAccountPaid(a)` consistently across table, edit modal, preview modal, and reports.
- **Merged Totals, P/L & Action Buttons in Sales & Purchases History:**
  - Multi-grain sales and purchases recorded together now merge **Date (`ቀን`)**, **Customer/Supplier (`ደንበኛ`/`አቅራቢ`)**, **Grand Total (`ጠቅላላ`)**, **Combined P/L (`ትርፍ/ኪሳራ`)**, and **Action Buttons (`👁️ ✏️ 🗑️`)** into a single clean group (`rowspan`).
  - Only individual grain names and quantities are listed row-by-row.
- **Combined Customer Receipt Preview & Batch Edit/Delete:**
  - Clicking **`👁️`** opens one combined receipt listing every grain, quantity, unit price, line total, and overall Paid/Remaining balance — **strictly excluding Profit/Loss (`ትርፍ/ኪሳራ`)** for customer printouts.
  - Clicking **`✏️`** or **`🗑️`** edits or deletes the entire multi-grain batch together while keeping inventory and linked credits in sync.
