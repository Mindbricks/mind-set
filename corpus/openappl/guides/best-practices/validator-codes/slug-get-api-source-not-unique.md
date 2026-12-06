---
title: SLUG_GET_API_SOURCE_NOT_UNIQUE
code: SLUG_GET_API_SOURCE_NOT_UNIQUE
severity: error
summary: the object of a slugSettings property has no get api or several, so the by-slug api has no single rule set to copy
---

# `SLUG_GET_API_SOURCE_NOT_UNIQUE`

Severity: **error**. The object of a slugSettings property has no get api or several, so the by-slug api has no single rule set to copy.

## What it means

For a `slugSettings` property the framework adds a `get<Object>By<Property>` api (for example
`getBookBySlug` on `/books/by-slug/:slug`). It is a copy of the object's get api with the selector
replaced, so it carries the same auth, ownership and tenant rules (ruling Q2 of #7286). With no
authored get api on the object there is nothing to copy; with several it is ambiguous whose rules the
copy would carry, so the framework refuses instead of guessing.

This is an error by the choice of lane L45 of epic #9931 (the triage recommendation); the maintainer
may relax it. The finding lists the get apis it found.

See [Slugs for data objects](../../cookbook/slugs-for-data-objects.md).

## How to fix

- Keep exactly one get api on the object that selects by id; the by-slug api is copied from it.
- Or write `get<Object>By<Property>` yourself (a get api selecting by the slug property): an authored
  api with that name replaces the copy and lifts the check.

## When it may stay

Never: without it the slug can be minted but not read by its slug.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
