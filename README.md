# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.67-backup-restore-fixed`
Project ID: `sertse-grain-hub`

## Fixes Included in v67
1. **Excel/CSV Backup & Restore Fixed:** Updated `downloadExcel()` to export full `=== SECTION ===` headers and JSON-encoded columns matching `importUnifiedBackup()`, so saving a CSV backup and re-importing it works cleanly without the "የተሟላ የባክአፕ CSV ፋይል አይደለም" error.
2. **History-Protected Sale Delete:** Added a guard on `deleteSale()` so sales with active credit or return history are not accidentally wiped, while keeping Old Credits (`oldCredits`) completely standalone and isolated.
