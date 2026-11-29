---
title: INTERNAL_CALL_HOOK_FIRED_AT_DEPTH_1
code: INTERNAL_CALL_HOOK_FIRED_AT_DEPTH_1
severity: warning
summary: a lifecycle hook calls API.<name> on a trigger that can fire at call depth 1
---

# `INTERNAL_CALL_HOOK_FIRED_AT_DEPTH_1`

Severity: **warning**. A lifecycle hook calls API.<name> on a trigger that can fire at call depth 1.

## What it means

A lifecycle hook (payment, subscription, marketplace, invoicing or fiscalization) is registered on a
trigger that its family fires **synchronously**, inside
the continuation of the API action that causes it, and the hook calls `API.<name>`. If some API of the
service reaches that trigger through an internal call (depth 1), the trigger fires the hook at depth 1,
and every `API.*` call of the hook throws `INTERNAL_CALL_DEPTH_EXCEEDED`. The dispatcher logs the error
and never awaits it, so nothing fails visibly. On every path that reaches the trigger directly (a REST
call, a machine call, a kafka consumer, a scheduled job) the hook runs at depth 0 and works.

The check is coarse. It proves that a path exists in the service, not that anything uses it today.

## How to fix

- Move the `API.*` calls out of the hook into the API that reaches the trigger, after the trigger
  returns.
- Or make the hook's work a direct data-layer or library call instead of an `API.*` call.

## When it may stay

When you have checked that no API of the service reaches this trigger through an internal call: the
only callers of the triggering API are REST, machine, kafka or scheduled. A ledger line names the
triggering API and lists its callers.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
