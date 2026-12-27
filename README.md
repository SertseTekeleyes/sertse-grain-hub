# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.27.81-fast-xlsx-import`
Project ID: `sertse-grain-hub`

## Updates in v81
- **Major Speed & Responsiveness Optimization:**
  - Parallelized Firestore `pullSnapshot()` using `Promise.all()` instead of 11 sequential awaits.
  - Auto-unlocks the login gate on page refresh when the Firebase Auth session is already active, loading directly from Firestore without redundant double-fetching.
  - Debounced real-time snapshot updates (`scheduleRenderAll`) and switched `renderAll()` to lazy-render only the currently active view instead of re-rendering all 10 hidden tabs on every database event.
- **Full Excel (`.xlsx`) Backup Import:**
  - Updated `importUnifiedBackup()` and the file picker to natively import `.xlsx` / `.xls` multi-sheet backups (including merged cells in the Old Credits sheet and Ethiopian date parsing), in addition to `.json` and `.csv`.
