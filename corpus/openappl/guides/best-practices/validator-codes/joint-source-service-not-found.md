---
title: JOINT_SOURCE_SERVICE_NOT_FOUND
code: JOINT_SOURCE_SERVICE_NOT_FOUND
severity: error
summary: a join source names a service that does not exist in the project
---

# `JOINT_SOURCE_SERVICE_NOT_FOUND`

Severity: **error**. A join source names a service that does not exist in the project.

## What it means

A static join (`jointSource`) is written `service:object`, and the service part resolves to no service
of the project. A bare name must exist on the same service; a prefixed name must resolve across the
project. See [Static joins](../../composition/static-joins.md).

The finding is an **error** when nothing in the project declares the service. It is a **warning**
(a deferred dependency) when the service is declared but not blueprinted yet, or when
`projectSettings.servicePlan` names it as planned. The warning goes away when that service exists.

The same family: `JOINT_SOURCE_NOT_FOUND` (the service resolves, the object does not),
`TARGET_SERVICE_NOT_FOUND` and [`TARGET_OBJECT_NOT_FOUND`](target-object-not-found.md) for fetch actions.

## How to fix

- Fix the service name (the message lists the available services and suggests the owner of a built-in
  object, for example the authentication service for the user object).
- Create the service, or declare it in the service plan when it is future work.

## When it may stay

The **warning** form stays while the other service is genuinely still to be written; a ledger line
names the service and the lane that will write it. In a fragment validation (one service alone) the
siblings are out of view: validate the whole blueprint before deciding. The **error** form never stays.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
