# Security Audit — 2026.12.26.72-hardened-clean
- Firebase Auth required for all Firestore reads, writes, and deletes.
- Owner account: sertsetekeleyes@gmail.com (full delete + hub_meta + assistants access).
- Assistants: read/create/update on ledger collections only; deletes blocked at Firestore rules level.
- Zero localStorage PIN/state persistence; CSP headers and X-Frame-Options: DENY enforced.
- No duplicate/unused helper functions in bundle.
