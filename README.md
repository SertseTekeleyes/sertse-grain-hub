# Sertse Grain Trading Hub — Critical Syntax Fix & Full Recovery (v2026.12.22.23-fixed)

## Root Cause Fixed
- **Fatal JavaScript `SyntaxError` in `handleCreditsCsvFile`** (`v2026.12.22.22`): An unescaped newline inside `/\r?\n/` (and raw BOM character) broke the entire inline `<script>` block on load, preventing all buttons, login, and tabs from working. Restored proper `/^\uFEFF/` and `/\r?\n/` regex escapes plus RFC-style quoted CSV parsing.

## Additional Bugs Fixed & Restored
- **Broker Multi-Lot Math (`computeBrokerMetrics`)**: Fixed missing `s +` inside nested `.reduce()` calls for `settledValue` and `totalPL`.
- **Firebase Firestore Sync Restored**: Re-integrated clean, non-duplicated `queueUpsert`, `queueDeleteDoc`, `queueMetaSync`, `flushSyncQueue`, `applyFirebaseSnapshot`, and `applyFirebaseCollection` across Sales, Purchases, Opening Credits, CSV Import, Brokers, Lots, Splits, Deposits, Cycles, Baltina, Returns, Inventory, Assistants, and Password/Settings changes.
- **Session Handling**: `logoutOwner()` now signs out of Firebase Auth as well, and persisted Firebase sessions cleanly hide the login gate.
- **Inventory & Credit Reversal**: Sale/Purchase edits and deletes properly adjust linked credits, validate stock on sale edits, and guard linked grains against accidental deletion.
- **Assistant Permissions & Credit Name Rules**: Restored tab visibility locking in `updateRoleUI()` and required customer/supplier names for credit/partial transactions.
- **PDF Download Buttons**: Restored `downloadReportPdf()` and `downloadPreviewPdf()` in Reports and Print Preview modals.
