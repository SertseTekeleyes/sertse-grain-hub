# Security Audit — 2026.12.27.80-charts-clean-security
- Firebase Auth required for all Firestore reads, writes, and deletes.
- Owner account: `sertsetekeleyes@gmail.com` (full CRUD + logs/assistants/settings).
- Hardcoded default PINs (`1234` / `0000`) removed from client state initialization.
- Unused legacy scripts/functions (`stampRecord`, `importJsonBackup`, `repairLocalCacheAndReload`, `saveNewInventoryGrain`, `defaultAssistantPerms`, unused CSV helpers) removed.
- Strict Content-Security-Policy, HSTS, X-Frame-Options: DENY, and nosniff headers configured in `firebase.json`.
