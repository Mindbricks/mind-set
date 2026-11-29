---
title: KAFKA_CONSUMER_ENUM_LITERAL_UNDECLARED
code: KAFKA_CONSUMER_ENUM_LITERAL_UNDECLARED
severity: warning
summary: a kafka consumer compares an event value with an enum literal the producer property does not declare
---

# `KAFKA_CONSUMER_ENUM_LITERAL_UNDECLARED`

Severity: **warning**. A kafka consumer compares an event value with an enum literal the producer property does not declare.

## What it means

A kafka-triggered API reads a field of the producer's record into a parameter, and an expression of
the API compares that parameter with a string (`this.status === 'shipped'`, or
`['shipped', 'lost'].includes(this.status)`) that the producer's `Enum` property does not declare in
its `enumOptions`. An event can only carry one of the declared values, so the comparison is constant:
the branch it guards never runs (or always runs), silently. This is a contract drift between two
services: usually the consumer was written against a different spelling or an older value set.

The check runs where the producer is a data-change or route event of an object it can resolve. There
is **one finding per producer and consumer**: every drifting comparison of the pair is listed in it, so
a consumer that applies events from many producers draws one finding per producer, not one per
parameter or literal.

## How to fix

- Compare with a value the producer declares.
- Or, when the producer really sends the value, add it to the producer property's `enumOptions`.

## When it may stay

When the literal guards a value that only another producer of the same topic sends and that producer
is not judged (a published message whose value the validator cannot read). A ledger line names that
producer.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
