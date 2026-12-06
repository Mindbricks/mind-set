---
title: AGENT_IMAGE_KEY_FIELD_INVALID
code: AGENT_IMAGE_KEY_FIELD_INVALID
severity: error
summary: an entry of inputSettings.imageKeyFields is not a request-body field path
---

# `AGENT_IMAGE_KEY_FIELD_INVALID`

Severity: **error**. An entry of `inputSettings.imageKeyFields` is not a request-body field path.

<!-- Emitted from: `src/patterns/custom/AIAgent.ts`. Sample message: Agent "contentReview": inputSettings.imageKeyFields entry "photos[0]" is not a request-body field path -->

## What it means

`inputSettings.imageKeyFields` is a comma-separated list of the request-body fields that hold the
storage keys of a run's images. Each entry is a dot path of plain names, such as `imageKey` or
`item.photoKeys`; the runtime follows it through the body's own properties. The entry in the finding
is something else: a URL, a bracket or a wildcard (`photos[0]`, `item.*`), a JSONPath (`$.imageKey`),
a name with a space, or one of the names `__proto__`, `prototype` and `constructor`. The field holds
a storage key of `inputSettings.imageBucket`; it never holds a URL, and the setting cannot name one.

## How to fix

- Write the entry as plain names joined by dots: `coverKey`, `item.photoKeys`.
- A field that holds several keys is declared once; send an array of keys in it. There is no index
  or wildcard syntax.
- To hand the agent a file that is not in the bucket, upload it to the agent's own route
  (`inputSettings.acceptsUpload`) instead.

## When it may stay

It may not: the runtime would never find the field, and the build refuses the entry rather than emit
a setting that reads nothing.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
