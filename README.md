# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.66-standalone-old-credit`
Project ID: `sertse-grain-hub`

## Fix Included in v66
- Removed the blocking `linked` check inside `deleteInventoryGrain()` so items can be deleted directly from inventory and Firestore without the "ተያይዟል / መሰረዝ አይቻልም" error.
- Kept Old Credits (`oldCredits`) completely standalone and isolated from inventory, sales, and purchases.
- Preserved the updated `firestore.rules` (case-insensitive owner check without `email_verified == true`).
