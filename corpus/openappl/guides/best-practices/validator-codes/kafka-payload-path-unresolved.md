---
title: KAFKA_PAYLOAD_PATH_UNRESOLVED
code: KAFKA_PAYLOAD_PATH_UNRESOLVED
severity: warning
summary: a data path read from an event does not resolve against the event shape
---

# `KAFKA_PAYLOAD_PATH_UNRESOLVED`

Severity: **warning**. A data path read from an event does not resolve against the event shape.

## What it means

A consumer or notification reads a `dataPath` from an event, and the path does not resolve against
that event at runtime, so the read is `undefined`. What the path resolves against depends on the
reader:

- a request parameter of a kafka-triggered API, and a notification target, read the event
  **record**: the generated listener unwraps the envelope first, so a row field is read bare
  (`status`, not `data.status`). Here the finding means the record has no such field (a
  `data.` or `old.` prefix on a record read is the separate warning `KAFKA_ENVELOPE_FLAT_READ`);
- a request parameter with `httpLocation: "request"`, and the other readers of the whole event,
  read the **envelope** (`id`, `type`, `actor`, `data`, `old`, ...). Here a row field is read as
  `data.<field>`.

The finding names which of these holds:

- the first segment is not a key of what the reader sees (on an envelope read the message lists the
  envelope keys, and suggests `data.<field>` for a row field);
- `data.<field>` or `old.<field>` on an envelope read: the data object has no such property;
- `old` is read on an event that is not an `updated` event;
- a segment is read under a scalar property that has no members.

For a topic published by publish actions, a key that no producer sends is the separate code
[`KAFKA_CONSUMER_KEY_NOT_PUBLISHED`](kafka-consumer-key-not-published.md). See
[Kafka controllers](../../business-apis/kafka-controllers.md).

## How to fix

- Fix the path to the one the message suggests (`data.<field>`, the field without the extra prefix).
- Fix the property name against the data object of the event.
- Read `old.` only on updated events.

## When it may stay

Rarely: the finding is about a path that evaluates to `undefined`. It may stay when the read is
deliberately optional and the consumer guards the absence, and the ledger line names the guard.
Several findings on one fan-in consumer usually share one cause; fix the cause once.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
