# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.65-firestore-rules-fixed`
Project ID: `sertse-grain-hub`

## Fix Included in v65
- Fixed `permission-denied` on Firestore delete/write operations by updating `firestore.rules` to remove the `request.auth.token.email_verified == true` requirement and use case-insensitive matching (`request.auth.token.email.lower() == "sertsetekeleyes@gmail.com"`).
- **Important:** Make sure to run `firebase deploy` (which deploys both hosting and `firestore.rules`), or `firebase deploy --only firestore:rules,hosting` so the new rules take effect immediately in your Firebase project.
