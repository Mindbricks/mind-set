---
title: KAFKA_CONSUMER_REQUIRED_PARAM_UNPRODUCED
code: KAFKA_CONSUMER_REQUIRED_PARAM_UNPRODUCED
severity: error
summary: a required consumer parameter reads a key that no producer of the topic carries
---

# `KAFKA_CONSUMER_REQUIRED_PARAM_UNPRODUCED`

Severity: **error**. A required consumer parameter reads a key that no producer of the topic carries.

## What it means

A kafka-triggered API declares a request parameter `required` and binds it to a key of the event, and
**no producer of the topic carries that key**. The required gate rejects every message at intake, so
the handler never runs: the API is dead by construction, and the blueprint is otherwise valid. When
only some producers carry the key, the finding is the warning
[`KAFKA_CONSUMER_REQUIRED_PARAM_PRODUCER_NULLABLE`](kafka-consumer-required-param-producer-nullable.md).

## How to fix

- Make the parameter optional (`required: false`) and derive the value in the data clause from the keys
  the topic does carry.
- Or publish the key from the producing side.

## When it may stay

Never: the consumer cannot run.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
