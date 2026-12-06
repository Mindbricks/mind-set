---
title: AGENT_SELF_APPROVAL_TOOL_ALSO_OPERATOR
code: AGENT_SELF_APPROVAL_TOOL_ALSO_OPERATOR
severity: error
summary: a tool is listed both in selfApprovalTools and in approvalRequiredTools
---

# `AGENT_SELF_APPROVAL_TOOL_ALSO_OPERATOR`

Severity: **error**. A tool is listed both in selfApprovalTools and in approvalRequiredTools.

## What it means

A tool call that needs a confirmation has exactly one approver class. `selfApprovalTools` means the user
who started the run confirms the call; `approvalRequiredTools` means an operator does. A name in both
lists would ask two different people to decide the same call, and the design is refused.

## How to fix

Remove the tool name from one of the two lists of the same `toolSettings` section:

- keep it in `selfApprovalTools` when the end user consents to the action (pay with a saved card,
  cancel an order);
- keep it in `approvalRequiredTools` when staff must approve it.

## When it may stay

Never: the generator cannot decide which approver the call waits for.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
