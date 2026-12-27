# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.27.76-sort-phone-csv-eth`
Project ID: `sertse-grain-hub`

## Updates in v76
- Recently updated/created records now sort to the top of Sales, Purchases, and Old Credits tables automatically.
- Search filters now match across name, grain, phone number, Ethiopian date, and ID.
- Strict exact-match autocomplete on party name inputs immediately clears auto-filled phone numbers if the spelling changes and no longer matches an existing record.
- Ethiopian phone number normalization (`normalizeEthPhone`) automatically formats numbers with `+251` and strips leading `0`.
- Full Excel/CSV backup (`downloadExcel`) exports all dates in Ethiopian calendar text format (`formatEthiopianDate`) to prevent Excel `###` display errors.
