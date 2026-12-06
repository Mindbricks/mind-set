---
title: AGENT_IMAGE_BUCKET_NOT_FOUND
code: AGENT_IMAGE_BUCKET_NOT_FOUND
severity: error
summary: inputSettings.imageBucket names a bucket the service that runs the agent cannot read by reference
---

# `AGENT_IMAGE_BUCKET_NOT_FOUND`

Severity: **error**. `inputSettings.imageBucket` names a bucket the service that runs the agent cannot read by reference.

<!-- Emitted from: `src/patterns/custom/AIAgent.ts`. Sample message: Agent "contentReview": inputSettings.imageBucket "itemPhotos" cannot be read by this agent -->

## What it means

An agent reads image references through the bucket layer of the service that runs it, so
`inputSettings.imageBucket` must name a RemoteBucket or a NativeBucket declared on that service: the
agent's own service, or the service named in `agentBasics.assignedService` for an agent of the agent
hub. The finding says which case applies:

- the service declares no Remote or Native bucket of that name (bucket names are exact, case
  included);
- the name is a DbBucket, which cannot be read by reference;
- the bucket belongs to another service of the project (the finding lists it);
- the agent is served by the agent hub service, which hosts no bucket, and no `assignedService` is
  declared.

## How to fix

- Name a RemoteBucket or NativeBucket of the service that serves the agent.
- If the bucket lives on another service, serve the agent from that service: declare it there, or
  set `agentBasics.assignedService` to it for a hub agent.
- For files kept in a DbBucket, move the images to a Remote or Native bucket, or upload them to the
  agent's own route.

## When it may stay

It may not: every run that references an image would be refused at runtime with
`AGENT_IMAGE_BUCKET_UNAVAILABLE`.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
