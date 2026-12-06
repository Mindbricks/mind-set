---
title: BUCKET_KEY_SPACE_SHARED
code: BUCKET_KEY_SPACE_SHARED
severity: error
summary: two buckets store into one physical bucket and one key prefix is empty or contains the other
---

# `BUCKET_KEY_SPACE_SHARED`

Severity: **error**. Two buckets store into one physical bucket and one key prefix is empty or contains the other.

<!-- Emitted from: `src/patterns/custom/bucket-key-space.ts`. Sample message: Bucket "media/b" (no keyPrefix) shares provider "main", bucket "shared-files" with "media/a" (keyPrefix "a/") -->

## What it means

A RemoteBucket or NativeBucket stores every object under `<keyPrefix>/<key>`, and its download
route and in-process reads accept any key inside that prefix. Two logical buckets here write into the
same physical bucket: the same bucket provider and the same `remoteBucketName` (or the provider's
`defaultBucketName`), or, for native buckets, the same `nativeBucketName` (or the project's managed
default). One of them has no `keyPrefix`, the two prefixes are equal, or one is a whole-segment
ancestor of the other (`media` and `media/thumbs`). That bucket can then read and address the other
bucket's objects by key, past the other bucket's own read rules. The check spans services, and the
finding is reported on every bucket of the pair.

## How to fix

- Give every bucket on the shared physical bucket its own `keyPrefix`, none containing another, for
  example the bucket's name (`avatars`, `documents`).
- Or move one bucket to its own physical bucket (`remoteBucketName`, `nativeBucketName`).

Objects that are already stored are not moved: after a prefix change, the old objects stay under
their old keys.

## When it may stay

It may not: the overlap lets one bucket's callers reach another bucket's files. A bucket alone on its
physical bucket may keep an empty `keyPrefix`.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
