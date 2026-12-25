# Sertse Grain Trading Hub (ሰርፀ የእህል ንግድ ማዕከል)

Version: `2026.12.25.63-login-restored-and-verified`
Project ID: `sertse-grain-hub`

## Root Cause Fixed in v63
- Repaired two corrupted lines in `index.html` from the v62 patch (`fufunction ethiopianToGregorianISO` and `FirebaseSfunction queueDeleteDoc`) that were breaking the `<script>` block and preventing `submitGateLogin()` from running.
- Kept 100% online-only Firebase Auth + Cloud Firestore sync, fixed Ethiopian date conversion (`3 መስከረም 2018 ዓ.ም`), and direct Firestore edit/delete.
