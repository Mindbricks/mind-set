---
title: RECOMMENDATION_RERANK_INVALID
code: RECOMMENDATION_RERANK_INVALID
severity: error
summary: a recommendation rerank setting is out of range or projects a hashed or secret property
---

# `RECOMMENDATION_RERANK_INVALID`

Severity: **error**. A setting of `RecommendationList.rerank` is out of its range, or its `stateFields`
names a hashed or secret property of the item object.

## What it means

The rerank (slice R5) judges the first `maxCandidates` filtered candidates of a recommendation list in
one bounded decision-provider request and blends the judged level with the neighbor score. Its
recommendation-specific settings have fixed ranges, and the finding names the one that is out of range
in `details.field`:

- `blend` must be a number between 0 and 1: `final = blend * level + (1 - blend) * neighbor score`.
- `timeoutMs` must be a positive integer: the strict per-request rerank budget in milliseconds (default
  1200). Past it the list is served in its unreranked order.
- `cacheTtlSeconds` must be a non-negative integer: how long a non-personalized list reuses a judgement
  (default 60; 0 disables the cache).
- `stateFields` must not name a hashed or secret property (`details.property`): the serving pipeline never
  hydrates such a column, so it would never reach the provider, and a secret must not be sent to one.

The rules the rerank shares with every judged page (the provider, the criteria, the projection, the page
cap) report the `DECISION_*` codes of the decision layer instead. See
[Recommendation engine](../../capabilities/recommendation-engine.md).

## How to fix

- Set the named setting inside its range, or remove it to take the default.
- Remove the hashed or secret property from `stateFields` and project a non-secret property that
  describes the item instead.

## When it may stay

Never. The generated rerank would otherwise use a default the designer did not choose, or leave a
projected field silently out of the judgement.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
