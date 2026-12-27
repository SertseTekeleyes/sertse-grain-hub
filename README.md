# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.27.74-full-i18n-no-auto-suggest`
Project ID: `sertse-grain-hub`

## Updates in v74
- Removed English grain auto-suggestion dictionary (`GRAIN_NAME_EN` auto-suggestions) so user-entered names are never auto-replaced or suggested in English.
- Expanded `applyTranslations()` to switch cards, subtitles, labels, table headers, buttons, and placeholders cleanly between Amharic and English.
- Preserved clean CSV backup/restore, strict prefix party auto-fill, password confirm + eye reveal, and hardened Firestore rules.
