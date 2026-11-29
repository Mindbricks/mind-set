---
title: LIST_PARAM_NOT_A_FILTER
code: LIST_PARAM_NOT_A_FILTER
severity: warning
summary: a list request parameter named like a filterable property is not applied as a filter
---

# `LIST_PARAM_NOT_A_FILTER`

Severity: **warning**. A list request parameter named like a filterable property is not applied as a filter.

## What it means

A list API declares a request parameter with the same name as a filterable property of its data
object. A declared parameter takes that property **out of the auto-applied filter set**, and nothing
in the query (`whereClause`, selectors, list filters) reads `this.<name>`. The list does not filter by
the value: it answers the rows of every value. A parameter that was meant to scope a list silently
widens it. See [List APIs](../../business-apis/list-api.md).

## How to fix

- To filter by the value, add the name to `query.whereClause.selectBy`, or read `this.<name>` in the
  where clause (an `additionalClauses` entry whose condition is `this.<name>` keeps it optional).
- To keep the plain auto filter, remove the parameter declaration.

## When it may stay

Never as a scope. It may stay when the parameter is deliberately only a carried value for a step other
than the where clause; then a line in the ledger says where the value is read.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
