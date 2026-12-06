---
title: RECOMMENDATION_LIST_POLICY_FIELD_UNKNOWN
code: RECOMMENDATION_LIST_POLICY_FIELD_UNKNOWN
severity: error
summary: a recommendation list policy names an unknown property of its item object
---

# `RECOMMENDATION_LIST_POLICY_FIELD_UNKNOWN`

## What it means

The list's `listPolicy.dedupeBy` or `listPolicy.maxPerValueProperty` names a
field that the recommended item's row does not carry. These settings read
one field directly from each candidate row.

## How to fix

Set the reported field to a property of the recommended item. Use its exact
spelling and capitalization. To disable deduplication, remove `dedupeBy`.
To disable the cap, remove both `maxPerValueProperty` and `maxPerValueCount`.

## When it may stay

An enabled recommendation list must clear this error to pass validation.

See also [RECOMMENDATION_LIST_POLICY_CAP_INCOMPLETE](recommendation-list-policy-cap-incomplete.md)
and the [index of validator codes](./index.md).
