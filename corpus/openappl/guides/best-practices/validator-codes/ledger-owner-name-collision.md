---
title: LEDGER_OWNER_NAME_COLLISION
code: LEDGER_OWNER_NAME_COLLISION
severity: error
summary: two ledger owners whose owner name plus ledger name spell the same generated names
---

# `LEDGER_OWNER_NAME_COLLISION`

Severity: **error**. Two ledger owners whose owner name plus ledger name spell the same generated names.

<!-- Emitted from: `src/patterns/custom/LedgerConfig.ts`. Sample message: The ledgers of "ware" (ledgerName "houseStock") and "wareHouse" (ledgerName "stock") in this service both generate the satellite objects -->

## What it means

A ledger with a name distinct from the owner name uses `sys_<owner><LedgerName>Entry`,
`...Movement` and `...Reservation` for its satellite objects. When the ledger name matches
or defaults to the owner name, its satellite prefix is `sys_<owner>Ledger` and its function stem
is `<OwnerModel>Ledger`.
The .NET classes use `<OwnerModel><Stem>Ledger` and `<OwnerModel><Stem>LedgerStore`.

A satellite name collision would make the ledgers share storage. A .NET class name collision
would generate duplicate classes. Either causes shared validation to refuse the design and name
both owners. For example, `ware` with `houseStock` and `wareHouse` with `stock` collide in both
families. Both generate `sys_wareHouseStockEntry` and `WareHouseStockLedger`.
See [Ledger](../../capabilities/ledger.md).

## How to fix

- Give one of the two owners a different `ledgerName`, one with which its owner name followed by the
  ledger name no longer spells the other's (for example `points` instead of `stock`).

## When it may stay

Never: it is an error, and the build refuses the project until one ledger name changes.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
