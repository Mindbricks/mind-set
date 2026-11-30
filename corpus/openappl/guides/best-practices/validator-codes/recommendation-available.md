---
title: RECOMMENDATION_AVAILABLE
code: RECOMMENDATION_AVAILABLE
severity: warning
summary: the object's interaction sources already support recommendation lists that nobody has authored yet
---

# `RECOMMENDATION_AVAILABLE`

Severity: **warning**, reported as info (`details.severity: "info"`). The interaction sources of
this object already have every role that some recommendation lists need, so those lists can be
turned on now.

## What it means

The object has `recommendationSettings.enabled: true`. Its interaction sources (for example order
lines with an item, a basket, a buyer and a time) carry every role that one or more recommendation
relations need, such as `popularity` or `coConsumed`. The finding names each ready list by kind and
relation in its message and in `details.lists`. Its path is `recommendationSettings.enabled`.

It is advice, not a defect. Nothing is generated until a list is authored.

## How to fix

- Author the lists you want under `recommendationSettings.lists`, using the relations it names.
- Or set `recommendationSettings.enabled` to `false` if this object should have no recommendations.

## When it may stay

Always. It is advice: it tells you what the model already supports. A ledger line says
"recommendations not wanted for this object" or "lists come in a later delivery".

See also [`RECOMMENDATION_ONE_MAPPING_AWAY`](recommendation-one-mapping-away.md), the
[index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
