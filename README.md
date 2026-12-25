# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.64-clean-online-fixed`
Project ID: `sertse-grain-hub`

## Fixes Included in v64
1. **Login Fixed:** Removed the corrupted `}st(...)` syntax error and duplicate `queueDeleteDoc` block in `index.html` that broke the `<script>` tag and stopped `submitGateLogin()` from running.
2. **Missing Helpers Restored:** Added `formatEthiopianDate()`, `collectKnownParties()`, and `downloadCsv()`.
3. **Online-Only Direct Firestore Writes/Deletes with Fast Retry:** `queueUpsert` and `queueDeleteDoc` now retry up to 3 times directly against Firestore when online, and immediately show a clear error banner/toast if offline or if a write/delete fails.
4. **Full English Mode & Grain Suggestions:** Preserved `localizeGrainName()` for English data display, `<datalist id="grain-suggestions-list">` for new grain suggestions, and searchable existing name picker in the Old Credit modal.
