# Sertse Grain Trading Hub — Old Credit Settlement & Full Paid Status (v2026.12.22.26-fixed)

## What's New
- Clarified the modal paid input label to **`አጠቃላይ የተከፈለ (ብር)`** so total payments can be entered directly.
- Added **`💵 ክፈል`** settle action button on every unpaid **የድሮ ዱቤ** row (`openSettleOldCreditModal` + `applySettleOldCredit`), supporting partial payments or one-tap full settlement (**`✅ ሙሉውን ክፈል`**).
- When remaining balance reaches `0`, the record is saved with `isSettled: true`, `settledDate`, highlighted as settled, and labeled **`✅ ሙሉ ለሙሉ ተከፍሏል`** in both the table and print preview.
