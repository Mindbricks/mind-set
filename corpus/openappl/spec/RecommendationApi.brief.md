# RecommendationApi (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationApi.md](./RecommendationApi.md) · Ontology: [RecommendationApi in Part 1](../ontology/RecommendationApi.md)

Serving-route options of a recommendation list (recommendation ADR section 5.4).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `routePath` | `String` | no |  |  | Overrides the list's route path (a leading slash is added). |
| `exposePublic` | `Boolean` | no |  |  | Null (the default) inherits the read gate of the item object's get api: its login, checkRoles, absoluteRoles and ownership (a login-free get api skips |

## Constraints

No rule beyond the property types is attributed to this pattern.
