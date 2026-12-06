---
title: FETCH_STATS_SECRET_FIELD
code: FETCH_STATS_SECRET_FIELD
severity: error
summary: a fetch stats action groups or aggregates a hashed or secret column
---

# `FETCH_STATS_SECRET_FIELD`

Severity: **error**. A fetch stats action groups or aggregates a hashed or secret column.

<!-- Emitted from: `src/patterns/custom/FetchStatsAction.ts`. Sample message: FetchStatsAction " -->

## What it means

A `FetchStatsAction` names a property its target object declares `hashed` or `isSecret` in
`bucketBy`, or as the column of a `sum`, `avg`, `min` or `max` stat. Both stat spellings count:
`min(field)` and the dash alias `min-field`. A bucket key is the stored column value itself, and a
`min` / `max` answers a stored value, so the stats answer would carry the credential (a password
digest, a pin) that every row read withholds. The check applies to local and cross-service targets
alike; names are matched case-insensitively. The finding points at `<action>.bucketBy` or
`<action>.stats[i]` and names the column and the target object.

## How to fix

- Aggregate or bucket a non-secret column instead.
- Or remove the stat, or the `bucketBy`.

`count`, `whereClause`, `matchValue` and `localKey` are not affected: filtering or looking up by a
secret column stays a legitimate read.

## When it may stay

Never: the action is refused at validation. If the column is not a credential, drop `hashed` /
`isSecret` from the property instead.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
