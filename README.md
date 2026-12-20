# Sertse Grain Trading Hub — History Preview Fix, No Permanent Delete & Clean Cycle View (v2026.12.20.19-verified)

## What changed
- Removed the **ሙሉ ሰርዝ** button from broker cards to protect inventory ledger integrity.
- Removed top cycle-switcher tabs (`cycleTabsHtml`) so archived cycles only stay in the bottom **የተወራረደ ታሪክ** table (and only return to active view on LIFO revert).
- Hardened `previewArchivedBrokerCycle` with safe fallbacks so clicking the preview button on archived cycles opens the print preview modal cleanly.
