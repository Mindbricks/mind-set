---
title: AGENT_IMAGE_READ_ON_BEHALF_LANGUAGE_NOT_SUPPORTED
code: AGENT_IMAGE_READ_ON_BEHALF_LANGUAGE_NOT_SUPPORTED
severity: error
summary: an agent asks to read image references as the event author on a language whose runtime does not do that
---

# `AGENT_IMAGE_READ_ON_BEHALF_LANGUAGE_NOT_SUPPORTED`

Severity: **error**. An agent asks to read image references as the event author on a language whose runtime does not do that.

<!-- Emitted from: `src/patterns/custom/AIAgent.ts`. Sample message: Agent "tagger" sets inputSettings.imageReadOnBehalfOf, which only the nodejs agent runtime honours for now -->

## What it means

`inputSettings.imageReadOnBehalfOf: true` makes a top-level machine run (a Kafka-triggered run, a
service call with no user) read its image references with the rights of the user it acts for, so
the bucket's read rules decide for that user. Only the Node.js agent runtime does this for now. The
agent is generated for another language (Rust resolves image references, but not this setting),
whose runtime would keep reading those references with the trusted machine rights. A setting meant to
narrow access would silently do nothing.

## How to fix

- Generate the agent's service (or the agentHub, or the agent's `assignedService`) in Node.js.
- Or remove `inputSettings.imageReadOnBehalfOf`, and check in the api that produces the storage key
  that its user may read that file.

## When it may stay

It may not: the setting is a security narrowing, and accepting it where it has no effect would hide
that the trusted read still applies.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
