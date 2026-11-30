# DecisionCacheSettings (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [DecisionCacheSettings.md](./DecisionCacheSettings.md) · Ontology: [DecisionCacheSettings in Part 1](../ontology/DecisionCacheSettings.md)

Caching for a DecisionAction or a FuzzyDomainFilter - both use the ONE decision cache of the decision layer, stored in the service's Redis.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  | When true, an identical (provider, pinned model, instructions, criteria, state) tuple reuses a stored DECISION instead of re-asking. |
| `ttlSeconds` | `Integer` | no |  |  | Lifetime of a cached decision in seconds. |
| `keyExtra` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript appended to the cache key for a dimension the framework cannot see (tenant, locale, a policy version). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
