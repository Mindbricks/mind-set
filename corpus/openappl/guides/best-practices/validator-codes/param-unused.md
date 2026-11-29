---
title: PARAM_UNUSED
code: PARAM_UNUSED
severity: warning
summary: a declared request parameter is read by nothing, so the caller value is dropped
---

# `PARAM_UNUSED`

Severity: **warning**. A declared request parameter is read by nothing, so the caller value is dropped.

## What it means

A request parameter is declared on an API, but no where clause, data clause or action script reads
`this.<name>`. The value the caller sends is silently dropped. On a list API a declared parameter is
never the auto filter of a same-named property, which makes the drop more likely.

On an API that consumes a kafka event the finding carries `details.severity: "info"`: the parameter
binds a key of the producer envelope that the consumer does not read.

Two stronger codes are separate: a **route** segment that names a property of the object and is never
bound is the error `ROUTE_PARAM_FIELD_UNBOUND` (the API answers rows of any value); a list parameter
named like a filterable property is [`LIST_PARAM_NOT_A_FILTER`](list-param-not-a-filter.md).

## How to fix

- Reference the value (`this.<name>` in the where clause, data clause or an action).
- Remove the parameter.
- If the parameter is part of the API contract on purpose, declare it `contractOnly: true`.

## When it may stay

On a **kafka consumer** the binding is often deliberate carriage: keeping it, especially with
`required: true`, documents and enforces the producer payload contract even though the consumer ignores
the key. A ledger line says "kept to enforce the producer contract". On any other API it should be
fixed.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
