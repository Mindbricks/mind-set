---
title: PAGINATION_ENABLED_RETIRED
code: PAGINATION_ENABLED_RETIRED
severity: warning
summary: the retired paginationOptions.paginationEnabled is set on a hand-written blueprint
---

# `PAGINATION_ENABLED_RETIRED`

Severity: **warning**. The retired paginationOptions.paginationEnabled is set on a hand-written blueprint.

## What it means

`paginationOptions.paginationEnabled` is retired: no compiler reads it. A list API is always paged
(`paginationOptions.defaultPageRowCount` sizes the page) unless it declares
`paginationOptions.unpaged: true`. A blueprint that sets `paginationEnabled: false` to return the whole
set still answers one page; one that sets `true` changes nothing. The finding is raised where a
blueprint is written by hand or by an agent (the compiler API's validation); an editor that writes the
key as a default does not draw it. An empty value (`""`, or no value) counts as not set and draws
nothing, here and in the structural check of the authoring skills.

## How to fix

- Remove `paginationEnabled`.
- To answer a list's whole result set in one response, set `paginationOptions.unpaged` to `true` (see
  its schema doc for the row ceiling and the transports that may reach an unpaged list).

## When it may stay

It has no effect either way; removing it is the only fix.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
