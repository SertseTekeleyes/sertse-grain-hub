# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.26.70-csv-en-pwd-eye`
Project ID: `sertse-grain-hub`

## Fixes Included in v70
1. **Full CSV Backup & Restore Fidelity:** Keeps `itemsJson`, `lotsJson`, `depositsJson`, and `archivedCyclesJson` intact so multi-day same-name credits and ledgers restore cleanly without corruption.
2. **Complete English / Amharic Localization:** Expands `applyTranslations()` across buttons, credits, backup/restore controls, and password management.
3. **Password Confirm + Hold-to-Reveal Eye Icon:** Adds Confirm New Password validation, press-and-hold eye reveal (`👁️`) on password fields, and Assistant Forgot Password reset flow.
