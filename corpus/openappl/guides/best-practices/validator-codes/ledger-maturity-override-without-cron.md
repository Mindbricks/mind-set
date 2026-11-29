---
title: LEDGER_MATURITY_OVERRIDE_WITHOUT_CRON
code: LEDGER_MATURITY_OVERRIDE_WITHOUT_CRON
severity: warning
summary: the earn API accepts an availableAt override but no maturity cron is declared
---

# `LEDGER_MATURITY_OVERRIDE_WITHOUT_CRON`

Severity: **warning**. The earn API accepts an availableAt override but no maturity cron is declared.

## What it means

The generated earn API always accepts the per-call `availableAt` override, but the maturity cron exists
only when the ledger declares an `entryMaturity` block. Without the block, a caller that passes a
future `availableAt` creates a lot that stays `pending` forever: consumption draws only on `available`
lots, and nothing ever flips the status. See [Ledger](../../capabilities/ledger.md).

## How to fix

- Declare an `entryMaturity` block. An empty block is enough: the cron defaults to hourly.
- Or make sure no caller of the earn API ever passes `availableAt`.

## When it may stay

When no caller of the earn API passes `availableAt` (it is not in any authored call, and the earn API is
not exposed to clients that can set it). A ledger line says who calls earn and with which fields.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
