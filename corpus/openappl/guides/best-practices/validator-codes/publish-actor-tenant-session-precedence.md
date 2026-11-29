---
title: PUBLISH_ACTOR_TENANT_SESSION_PRECEDENCE
code: PUBLISH_ACTOR_TENANT_SESSION_PRECEDENCE
severity: warning
summary: actorTenantId on a publish action is ignored whenever the call has a session tenant
---

# `PUBLISH_ACTOR_TENANT_SESSION_PRECEDENCE`

Severity: **warning**. ActorTenantId on a publish action is ignored whenever the call has a session tenant.

## What it means

A [PublishEventAction](../../actions/publish-event-action.md) declares `actorTenantId`. That
expression is meaningful only on session-less or application-level APIs. When the call carries a
session with a non-empty tenant, the session tenant takes precedence and the `actorTenantId`
expression is **not evaluated**. The validator warns whenever the field has a source, whatever the
API is.

## How to fix

- Remove `actorTenantId` from a publish action on an API that always runs with a tenant session. It does
  nothing there.
- Keep it on an API that runs without a session (a scheduled job, a consumer of a kafka event, a
  machine call that carries no tenant) and give it the tenant of the record being processed.

## When it may stay

On an API that is called both with and without a session: the field is the tenant of the no-session
path, and the session path ignoring it is the intended behaviour. The warning cannot tell the two
shapes apart, so it stays; a ledger line lists the caller shapes of the API (which carry a session,
which do not).

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
