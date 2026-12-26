# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.26.72-hardened-clean`
Project ID: `sertse-grain-hub`

## Audit & Cleanup Summary
- Removed duplicate/unused `importJsonBackup` helper and consolidated duplicate CSS rules.
- Hardened `firestore.rules` so ledger `delete` and `logs` updates are owner-only.
- Verified clean 7-file bundle with zero nested zips, zero backup artifacts, and CSP headers active.
