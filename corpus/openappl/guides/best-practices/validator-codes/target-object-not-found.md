---
title: TARGET_OBJECT_NOT_FOUND
code: TARGET_OBJECT_NOT_FOUND
severity: error
summary: a fetch action targets a data object that does not exist
---

# `TARGET_OBJECT_NOT_FOUND`

Severity: **error**. A fetch action targets a data object that does not exist.

## What it means

A fetch action (`FetchObjectAction`, `FetchStatsAction`) names a `targetObject` that does not exist.
A bare name must be an object of this service; `service:object` must resolve across the project (the
bare name of an object that lives in another service also resolves, through the cross-service read
path). Without the check the blueprint passes and fails when the generated code is compiled. See
[FetchObjectAction](../../actions/fetch-object-action.md).

It is a **warning** (a deferred dependency) when the service is declared but carries no data object
yet. A prefix naming a service that does not exist is the separate code `TARGET_SERVICE_NOT_FOUND`.

## How to fix

- Fix the object name; the message lists the objects of the service (or of the named service).
- If the object lives in another service, write the `service:object` form.
- Create the object when it is missing from the design.

## When it may stay

The warning form stays while the owning service is still to be populated, with a ledger line naming
it. The error form never stays.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
