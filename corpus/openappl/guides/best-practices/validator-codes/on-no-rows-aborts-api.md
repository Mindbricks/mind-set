---
title: ON_NO_ROWS_ABORTS_API
code: ON_NO_ROWS_ABORTS_API
severity: warning
summary: onNoRows throwError with the default onActionError aborts the whole API on an empty match
---

# `ON_NO_ROWS_ABORTS_API`

Severity: **warning**. OnNoRows throwError with the default onActionError aborts the whole API on an empty match.

## What it means

An [update](../../actions/update-crud-action.md) or [delete](../../actions/delete-crud-action.md) action
sets `onNoRows: "throwError"` and leaves `onActionError` at its default (`throwError`). When the
`whereClause` matches no row the action raises a 404 and that error aborts the API.

If the action runs **after** the main write, the main write is already committed: a workflow is not a
transaction and nothing rolls it back. The caller sees a 404 for an operation that did happen.

## How to fix

- For a post-main update or delete, set `onActionError: "completeApi"` and read
  `this.<actionName>Error` in a later step if the miss matters.
- Or drop `onNoRows: "throwError"` (the default `ignore` completes the action with an empty result).
- Keep the combination only for a guard that runs before the main write.

## When it may stay

On a **pre-main guard**: the action runs before the main operation, an empty match means "the row the
request names is not there", and aborting the API with a 404 before anything is written is exactly
what you want. The validator cannot see the stage of the action from its configuration, so it warns
on every such action; a ledger line says "pre-main guard, nothing written yet".

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
