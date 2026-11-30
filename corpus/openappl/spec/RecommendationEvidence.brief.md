# RecommendationEvidence (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationEvidence.md](./RecommendationEvidence.md) · Ontology: [RecommendationEvidence in Part 1](../ontology/RecommendationEvidence.md)

One evidence relation of a recommendation list (recommendation ADR section 3): the relation, the source that feeds it and its weight in an explicit blend.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `relation` | `RecommendationRelation` | yes |  | `coPurchased`, `coConsumed`, `coViewed`, `consumedAfter`, `popularity`, `repeat`, `similarContent` | The evidence relation (RecommendationRelation). |
| `source` | `String` | no | `"auto"` |  | The interaction source that feeds the relation: a declared source's name, or `auto` (the default) for every discovered and declared source that carries |
| `weight` | `Double` | no | `1` |  | The relation's weight when a list blends several relations. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
