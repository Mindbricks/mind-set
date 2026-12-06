---
title: RECOMMENDATION_LIST_POLICY_CAP_INCOMPLETE
code: RECOMMENDATION_LIST_POLICY_CAP_INCOMPLETE
severity: error
summary: a recommendation list's per-value cap needs both an item property and a positive count
---

# `RECOMMENDATION_LIST_POLICY_CAP_INCOMPLETE`

## What it means

The recommendation list declares a per-value cap without a property or a
positive integer count. The cap needs both to limit how many recommended
items can share a value.

## How to fix

Set `listPolicy.maxPerValueProperty` to an item property and
`listPolicy.maxPerValueCount` to a positive integer. For example, use
`{ "maxPerValueProperty": "brand", "maxPerValueCount": 2 }` to return at
most two items per brand when `brand` is an item property. To disable the
cap, remove both fields.

## When it may stay

An enabled recommendation list must clear this error to pass validation.

See also [RECOMMENDATION_LIST_POLICY_FIELD_UNKNOWN](recommendation-list-policy-field-unknown.md)
and the [index of validator codes](./index.md).
