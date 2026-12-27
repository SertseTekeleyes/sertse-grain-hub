# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.27.77-xlsx-sheets-filter-sort`
Project ID: `sertse-grain-hub`

## Updates in v77
- Replaced single-sheet CSV export with a true multi-sheet Excel (`.xlsx`) workbook via SheetJS (`8` clean tabs: `1-ግዢ`, `2-ሽያጭ`, `3-የድሮ ዱቤ` with merged cells for same name, `4-ክምችት`, `5-ዱቤዎች`, `6-ባልትና`, `7-ተመላሽ`, `8-ደላላ`). Removed raw `itemsJson`/`expensesJson` columns completely and formatted all dates in Ethiopian calendar text.
- Replaced "Filter CSV" buttons with interactive **Filter / Sort** modal (`openTableFilterModal`) allowing filtering by grain type and sorting by recent update, name, or amount.
- Added an **Old Credit (`የድሮ ዱቤ`)** KPI card directly on the Dashboard.
