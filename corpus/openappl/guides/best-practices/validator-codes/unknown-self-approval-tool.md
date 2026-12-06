---
title: UNKNOWN_SELF_APPROVAL_TOOL
code: UNKNOWN_SELF_APPROVAL_TOOL
severity: error
summary: a selfApprovalTools entry names no tool registered by its toolSettings section
---

# `UNKNOWN_SELF_APPROVAL_TOOL`

Severity: **error**. A selfApprovalTools entry names no tool registered by its toolSettings section.

## What it means

Each entry of `toolSettings.selfApprovalTools` must be the exact name of a tool the same `toolSettings`
section registers. The confirmation gate attaches by that name. An entry that matches no registered
tool (a typo, another spelling, a tool of another agent) attaches to nothing, so the real tool would
fire without the user's confirmation. A consent gate fails closed, so the design is refused. The error
lists the registered tool names in `registeredTools`.

## How to fix

- Correct the entry to one of the registered tool names the error lists.
- Or register the tool in this `toolSettings` section, or remove the entry.

## When it may stay

Never: an entry that matches no tool protects nothing.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
