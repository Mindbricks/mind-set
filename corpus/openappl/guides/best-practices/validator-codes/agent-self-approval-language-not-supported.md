---
title: AGENT_SELF_APPROVAL_LANGUAGE_NOT_SUPPORTED
code: AGENT_SELF_APPROVAL_LANGUAGE_NOT_SUPPORTED
severity: error
summary: an agent asks its own user to confirm tools, and its target language does not enforce that yet
---

# `AGENT_SELF_APPROVAL_LANGUAGE_NOT_SUPPORTED`

Severity: **error**. An agent asks its own user to confirm tools, and its target language does not enforce that yet.

## What it means

`toolSettings.selfApprovalTools` is a consent gate: the run pauses before each listed tool fires and
waits until the user who started the run confirms it. Only the Node.js agent runtime enforces this gate
today. An agent generated in another language would register the listed tools and call them with no
confirmation at all, so the design is refused instead.

The language is the one that generates the agent: its service's language, its `assignedService`'s
language, or the agentHub's (the project language when nothing else is set). The error names which one
applies.

## How to fix

- Generate the service (or the agentHub) that emits this agent in Node.js.
- Or remove `toolSettings.selfApprovalTools` from the agent; use `approvalRequiredTools` if an operator,
  rather than the run's own user, should confirm the calls.

## When it may stay

Never: the build would emit an agent that skips the confirmation it was designed to ask for. The error
goes away by itself once the agent's language enforces the gate.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
