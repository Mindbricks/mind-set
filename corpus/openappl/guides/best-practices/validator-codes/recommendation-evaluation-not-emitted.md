---
title: RECOMMENDATION_EVALUATION_NOT_EMITTED
code: RECOMMENDATION_EVALUATION_NOT_EMITTED
severity: warning
summary: recommendationSettings.evaluationCron is set, but this service generates no evaluation job to schedule
---

# `RECOMMENDATION_EVALUATION_NOT_EMITTED`

Severity: **warning**. The object declares `recommendationSettings.evaluationCron`, but the
generated service has no recommendation evaluation job, so the schedule does nothing.

## What it means

The offline / online evaluation of recommendation lists (Recall@K and NDCG@K over a holdout, CTR
and conversion from the impressions) is generated together with the `engine: sql` refresh, and only
by the languages that emit it (nodejs so far). The finding is reported at
`recommendationSettings.evaluationCron` when either:

- the service generates a language without the evaluation job (`details.serviceLanguage`), or
- the service runs no `engine: sql` refresh: its database is not PostgreSQL, or no list has a
  computed relation that resolves to an interaction source.

`evaluationCron` is off (null) by default; without it nothing is reported.

## How to fix

- Remove `recommendationSettings.evaluationCron` (the cleared field, `details.clearedBy`).
- Or meet the condition: a nodejs service on PostgreSQL whose lists compute a relation from a source.

## When it may stay

When the blueprint is shared with a nodejs build of the same service and the schedule is meant for
that build. A ledger line names it.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
