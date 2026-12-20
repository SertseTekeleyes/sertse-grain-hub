# Sertse Grain Trading Hub — Direct Online-First Package

- `index.html`: Writes sales, purchases, inventory, and deletes **directly to Firebase Firestore** (`writeOnlineFirst`) when online, and displays exact Firebase/Auth error messages instead of hiding failures behind "Saved offline".
- `firebase.js`: Modular Firebase v10 Auth + Firestore bridge (`./firebase.js?v=2026.12.20.3`).
- `firebase.json`: Hosting no-cache headers for `index.html` and `firebase.js`.

Deploy:
```bash
firebase deploy --only hosting
```
