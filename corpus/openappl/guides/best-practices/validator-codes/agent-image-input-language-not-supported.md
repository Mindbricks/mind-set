---
title: AGENT_IMAGE_INPUT_LANGUAGE_NOT_SUPPORTED
code: AGENT_IMAGE_INPUT_LANGUAGE_NOT_SUPPORTED
severity: error
summary: an agent declares image input by bucket reference that its generation language does not resolve
---

# `AGENT_IMAGE_INPUT_LANGUAGE_NOT_SUPPORTED`

Severity: **error**. An agent declares image input by bucket reference that its generation language does not resolve.

<!-- Emitted from: `src/patterns/custom/AIAgent.ts`. Sample message: Agent "contentReview" declares image input by bucket reference (inputSettings.imageBucket / imageKeyFields), which only the nodejs agent runtime resolves for now -->

## What it means

The agent sets `inputSettings.imageBucket` and `inputSettings.imageKeyFields`. Only the Node.js
agent runtime resolves these references today. The agent is generated in another language: by its
own service, by the service named in `agentBasics.assignedService`, or by the agent hub. There the
runtime would accept the setting and send the storage key to the model as text, never the image, so
a review agent would judge items it cannot see. The finding names the agent, the language and where
that language comes from.

## How to fix

- Generate the service that hosts the agent (its own service, its `assignedService`, or the agent
  hub) in Node.js.
- Or remove the two fields and hand the agent its images through a multipart upload
  (`inputSettings.acceptsUpload`).

## When it may stay

It may not: the build would ship a setting that does nothing. The other languages gain the feature
through their port records; the error goes away for a language once its runtime resolves the
references.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
