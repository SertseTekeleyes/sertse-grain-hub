# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.27.82-full-clean`
Project ID: `sertse-grain-hub`

## Updates in v82
- **Session & Refresh Behavior Fixed:**
  - Uses Firebase `browserSessionPersistence` + tab session guard: requires password on fresh open or after logout, and stays logged in on page refresh once authenticated.
- **Database Read Speed Boosted:**
  - Eliminated duplicate `pullSnapshot()` + `subscribeAll()` double-reads on login.
  - Non-owner accounts skip subscribing to restricted `logs`/`assistants` collections.
  - Debounced snapshot rendering to 25ms and lazy-rendered only the active view.
- **4-Digit PIN System Completely Removed:**
  - Removed all PIN state, buttons, modals, and client-side reset code fallbacks; password updates use real Firebase Auth.
- **Broker Profit/Loss Chart Fixed:**
  - Fixed date range filtering across active lots and archived cycles (`7d`, `30d`, `1y`, `all`, `custom`).
  - Added Y-axis gridlines, zero baseline, value labels directly on bars, and date-range indicator badge.
- **Code & CSS Cleanup:**
  - Deduplicated CSS rules (`.table-wrap`, `.btn`, `.btn:active`) and removed unused functions.
