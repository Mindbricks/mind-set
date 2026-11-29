---
title: MSCRIPT_LIST_AUTO_FILTER_BARE_READ
code: MSCRIPT_LIST_AUTO_FILTER_BARE_READ
severity: warning
summary: a list expression reads an auto filter by its property name instead of this.filter_<prop>
---

# `MSCRIPT_LIST_AUTO_FILTER_BARE_READ`

Severity: **warning**. A list expression reads an auto filter by its property name instead of this.filter_<prop>.

## What it means

On a `list` API every property with `isFilterParameter: true` is an auto filter: the caller's value
binds as **`this.filter_<prop>`** (`null` when no value is sent), and the where clause applies it. An
expression of the same API reads `this.<prop>` instead, the spelling the property has elsewhere.

- When no other name on `this` owns `<prop>`, the reference compiler for the nodejs target also binds
  `this.<prop>` as an alias of the filter, so the read works there. It is still the wrong spelling:
  the alias is not the contract, and it disappears as soon as a request
  parameter, an action result or a context value takes the name.
- When the generated manager itself owns the name (for example `name`, the API's own name), no alias
  is bound: the read returns the manager's value, never the caller's filter.

See the [Runtime context card](../../business-apis/runtime-context.md#list) and
[List APIs](../../business-apis/list-api.md#per-property-filter-parameters).

## How to fix

- Read the filter as `this.filter_<prop>`.
- Or, when the value is an input of the API rather than a filter, declare `<prop>` under
  `parameters.requestParameters`: the property then leaves the auto-filter set and `this.<prop>` is its
  one binding, applied only where your clause reads it.

## When it may stay

Not as a design choice. A blueprint compiled only for the nodejs target works through the alias, and a
ledger line may record the read until it is rewritten; the rewrite is one word.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
