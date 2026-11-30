---
title: RECOMMENDATION_ONE_MAPPING_AWAY
code: RECOMMENDATION_ONE_MAPPING_AWAY
severity: warning
summary: a recommendation list needs one more field mapped on an interaction source before it can be used
---

# `RECOMMENDATION_ONE_MAPPING_AWAY`

Severity: **warning**, reported as info (`details.severity: "info"`). A recommendation relation
could be used on this object if one interaction source mapped one more role.

## What it means

The object has `recommendationSettings.enabled: true`. One of its interaction sources carries all but
one role of a relation. For example, order lines have an item and a basket, but `coPurchased` also
needs `validWhen` (which baskets count as completed). The message names the field to set and the
source to set it on, such as "Set validWhen on source "orders" for ...". `details.lists[].mappings`
lists the same as `{ source, role, field }`. Its path is `recommendationSettings.sources`.

## How to fix

- Set the named field on the named source in `recommendationSettings.sources`. The list then
  becomes ready and is reported by [`RECOMMENDATION_AVAILABLE`](recommendation-available.md).
- Or leave the source as it is if that list is not wanted.

## When it may stay

Always. It is advice. A ledger line says which list was not wanted, or that the data for
the missing role does not exist yet.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
