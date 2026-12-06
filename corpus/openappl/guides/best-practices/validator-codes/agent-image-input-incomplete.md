---
title: AGENT_IMAGE_INPUT_INCOMPLETE
code: AGENT_IMAGE_INPUT_INCOMPLETE
severity: error
summary: an agent sets only one of the two fields that image input by bucket reference needs
---

# `AGENT_IMAGE_INPUT_INCOMPLETE`

Severity: **error**. An agent sets only one of the two fields that image input by bucket reference needs.

<!-- Emitted from: `src/patterns/custom/AIAgent.ts`. Sample message: Agent "contentReview" sets inputSettings.imageBucket without inputSettings.imageKeyFields -->

## What it means

Image input by bucket reference lets a run that carries no upload (a Kafka event, a service call, a
JSON body) hand the agent its images by storage key. It needs two fields of `inputSettings` together:
`imageBucket` names the bucket, and `imageKeyFields` lists the request-body fields that hold the
storage keys. The agent sets one without the other, so no image would ever be read and the key would
reach the model as plain text. The finding names the field that is missing.

## How to fix

- Set the missing field: `imageBucket` to a RemoteBucket or NativeBucket of the service that serves
  the agent, `imageKeyFields` to the body fields that hold the keys (`imageKey`, `item.photoKeys`).
- Or remove the field that is set, if the agent should not read images by reference.

## When it may stay

It may not: half the declaration configures nothing, and a design that relies on it would send image
keys to the model as text.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
