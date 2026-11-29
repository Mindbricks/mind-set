---
title: PAYMENT_LIFECYCLE_HOOK_NOT_LOWERED
code: PAYMENT_LIFECYCLE_HOOK_NOT_LOWERED
severity: warning
summary: a payment lifecycle hook carries a script or condition that not every language target runs
---

# `PAYMENT_LIFECYCLE_HOOK_NOT_LOWERED`

Severity: **warning**. A payment lifecycle hook carries a script or condition that not every language target runs.

## What it means

A payment lifecycle hook declares a `script` or a `condition`. Only some language targets lower it into
executable code (nodejs, dotnet, java and rust). The other targets (golang, python) emit a deferred
marker instead and never run the logic. The warning is raised once per slot that carries logic and
does not look at the language of the service, so on a nodejs, dotnet, java or rust build it is
information and the hook runs. See [Payment workflow](../../capabilities/payment-workflow.md).

## How to fix

- Build the service on a target that lowers the hook.
- Or move the logic into a BusinessApi that the payment flow calls.

## When it may stay

When the service is built on a target that lowers hooks: the hook runs, and the warning only states what
other targets would do. A ledger line names the target the service is built for.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
