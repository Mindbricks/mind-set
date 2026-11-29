---
title: KAFKA_CONSUMER_REQUIRED_PARAM_PRODUCER_NULLABLE
code: KAFKA_CONSUMER_REQUIRED_PARAM_PRODUCER_NULLABLE
severity: warning
summary: a required consumer parameter reads a key that a producer can send as null or leave out
---

# `KAFKA_CONSUMER_REQUIRED_PARAM_PRODUCER_NULLABLE`

Severity: **warning**. A required consumer parameter reads a key that a producer can send as null or leave out.

## What it means

A kafka-triggered API declares a request parameter `required` and binds it to a key of the event.
The required gate answers `400 MISSING_REQUIRED_PARAMETER` for a null or undefined value, and a
message on the kafka channel has no caller to answer: the event is **rejected before the handler
runs, silently**. The producing side can send null or no value in one of these ways:

- a nullable column of the produced object (`isRequired` is not set);
- a published message with the key absent, set to a literal `null`, or taken from an optional
  parameter of the producing API that its caller may omit;
- a topic that carries more than one payload shape (an API that raises its route event and also
  publishes to the same topic), where only some of the shapes carry the key.

There is **one finding per producer and consumer**: it lists every required parameter of the consumer
that this producer can leave empty, so a consumer that applies events from many producers draws one
finding per producer, not one per parameter or per topic of the same producer. When no producer
carries the key at all, the code is the error `KAFKA_CONSUMER_REQUIRED_PARAM_UNPRODUCED` instead. The
enum half of the same contract (a consumer comparing with a value the producer never sends) is
[`KAFKA_CONSUMER_ENUM_LITERAL_UNDECLARED`](kafka-consumer-enum-literal-undeclared.md).

## How to fix

- Make the consumer parameter optional (`required: false`) and handle the absence in the flow (a
  condition or an action script).
- Or make the producing side always send a non-null value (`isRequired: true` on the column, or the
  key published by every producer, from a required parameter).
- Or stop publishing the shape that cannot satisfy the contract onto the topic.

## When it may stay

When the producer can never send the value empty although the validator cannot prove it (a value that
is always set by an earlier step of every producing API). A ledger line states, for each producer, why
the value is never empty; a new producer of the topic draws its own finding.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
