# RecommendationFilters (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationFilters.md](./RecommendationFilters.md) · Ontology: [RecommendationFilters in Part 1](../ontology/RecommendationFilters.md)

Deterministic serve-time filters of a recommendation list (recommendation ADR section 5.2).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `visibleWhen` | [`MScript`](./MScript.brief.md) | no |  |  | MScript over the candidate row: the item's visibility rule (e.g. published), on top of its read gate and tenant. |
| `availableWhen` | [`MScript`](./MScript.brief.md) | no |  |  | MScript over the candidate row: stock or availability. |
| `compatibleWhen` | [`MScript`](./MScript.brief.md) | no |  |  | MScript over `{ anchor, candidate }` for anchor-based lists: structured compatibility, e.g. `candidate.batteryType == anchor.batteryType`. |
| `excludeConsumedBy` | `String` | no |  |  | A source name or a signal label (`shoppingCart`, `ordered`, ...): items the calling actor (the user, or a guest cart's session) already has in a matching source |

## Constraints

No rule beyond the property types is attributed to this pattern.
