---
title: KAFKA_CONSUMER_KEY_NOT_PUBLISHED
code: KAFKA_CONSUMER_KEY_NOT_PUBLISHED
severity: warning
summary: a consumer reads a key that no producer of the topic publishes
---

# `KAFKA_CONSUMER_KEY_NOT_PUBLISHED`

Severity: **warning**. A consumer reads a key that no producer of the topic publishes.

## What it means

A consumer reads a key from a topic that is produced by publish actions, and none of the statically
resolvable messages of that topic carries the key. The read is `undefined` at runtime. The finding
lists the keys the producers do publish, and often the corrected path (for example `data.` or `old.`
prefix removed, because the listener already unwrapped the envelope).

This is the contract check between a producer and a consumer: the two sides were written apart and
the consumer expects a key the producer never sent. See [Kafka controllers](../../business-apis/kafka-controllers.md).

## How to fix

- Fix the consumer path to a key the producer publishes.
- Or add the key to the producer's message (the producing service owns that change).
- Check the other contract facts at the same time: the enum values of the key, and whether it can be
  null.

## When it may stay

Only when a producer that this check cannot resolve statically (a computed topic, a producer in
code) does publish the key. A ledger line names that producer.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
