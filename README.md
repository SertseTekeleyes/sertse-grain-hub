# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.31.89-edit-credit-name-search-status`
Project ID: `sertse-grain-hub`

## Updates in v89
- **Mandatory Real Name & Searchable Picker When Editing Sales/Purchases to Credit (`ዱቤ`):**
  - When editing a sale (`openEditSaleModal`) or purchase (`openEditPurchaseModal`) so that it has remaining credit (`due > 0`), the app now requires a real customer/supplier name (blocking empty or generic `ተራ ደንበኛ`/`አቅራቢ` names with an immediate warning and focus).
  - Added both searchable autocomplete (`party-suggestions-list`) and a quick-pick dropdown of existing credit/customer/supplier names (with phone auto-fill), plus one-click **`↩️ ሙሉ ዱቤ (0)`** and **`✅ ሙሉ ክፍያ`** buttons.
- **Clear Paid vs Remaining Credit Badges in Sales & Purchases History Tables:**
  - Every row group in `#sales-history-tbody` and `#purchases-history-tbody` now displays **`✅ ተከፍሏል (ቀሪ: 0)`** when fully paid, or **`ቀሪ ዱቤ: X ብር`** when unpaid/partial, and syncs directly with `customerCredits` / `supplierCredits`.
