# PropertyIndexSettings (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertyIndexSettings.md](./PropertyIndexSettings.md) · Ontology: [PropertyIndexSettings in Part 1](../ontology/PropertyIndexSettings.md)

Index configuration for the data property across supported storage and caching layers.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `indexedInElastic` | `Boolean` | no | `true` |  | Determines whether the property is searchable in the Elasticsearch CQRS index. |
| `fulltextSearch` | `Boolean` | no | `false` |  | If set to true, the generated service will create an additional text index in elastic search other than the type based term query. |
| `indexedInDb` | `Boolean` | no | `false` |  | Specifies whether a native database index should be created for this property to accelerate selection queries. |
| `unique` | `Boolean` | no | `false` |  | Indicates whether the property's value must be unique across all records. |
| `clusterInRedis` | `Boolean` | no | `false` |  | Makes this property a CLUSTER KEY of the object's query cache — the slice dimension along which cached list answers are invalidated. |
| `cacheSelect` | `Boolean` | no | `false` |  | Defines whether this property is used as a key in Redis entity cache for batch-select operations. |
| `isSecondaryKey` | `Boolean` | no | `false` |  | Marks the property as a secondary identifier, improving query performance on non-primary keys. |

## Constraints

No rule beyond the property types is attributed to this pattern.
