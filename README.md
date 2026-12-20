# Sertse Grain Trading Hub — Broker Archive Carryover & Revert Package (v2026.12.20.12)

## What changed
- **Archive Carryover (`archiveBrokerCycle`)**:
  - Archives a cycle once all lots are settled (`remainingKg <= 0.01`), even if there is an over-deposit/credit (`carryoverCredit`).
  - Automatically transfers any credit/over-deposit to the next cycle as a carryover entry (`FROM-CYCLE-X`) and marks it in both the archive table and the Print Preview statement.
- **Full Revert (`revertBrokerArchivedCycle`)**:
  - Restores the archived cycle's lots, deposits, cycle number, and reconciles inventory stock back as it was.
