# DataProperty (brief)

**Level:** `chapter` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [DataProperty.md](./DataProperty.md) · Ontology: [DataProperty in Part 1](../ontology/DataProperty.md)

The definition of a data property within a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basicSettings` | [`PropertyBasicSettings`](./PropertyBasicSettings.brief.md) | yes |  |  | Defines the foundational attributes of the data property — name, type, isRequired, isFilterParameter, enumOptions (when type === 'Enum'), defaultValue |
| `indexSettings` | [`PropertyIndexSettings`](./PropertyIndexSettings.brief.md) | no |  |  | Controls how the property is indexed in storage systems to optimize lookup and uniqueness behaviors. |
| `relationSettings` | [`PropertyRelation`](./PropertyRelation.brief.md) | no |  |  | Defines relationship mappings when `basicSettings.hasRelation === true`. |
| `sessionSettings` | [`PropertySessionSettings`](./PropertySessionSettings.brief.md) | no |  |  | Specifies how the property's value is derived from the session context when this block is populated. |
| `staticJoin` | [`PropertyStaticJoin`](./PropertyStaticJoin.brief.md) | no |  |  | Defines the static-join configuration when this block is populated. |
| `graphEdge` | [`PropertyGraphEdge`](./PropertyGraphEdge.brief.md) | no |  |  | Opt-in graph edge for an FK-relation property (docs/ADR-graph-database-layer.md §4a/§5). |
| `decisionSource` | [`PropertyDecisionSource`](./PropertyDecisionSource.brief.md) | no |  |  | Opt-in WRITE-TIME CLASSIFICATION of this property (decision layer binding point B, docs/ADR-decision-layer-system-one.md section 5). |
| `uploadSettings` | [`PropertyUploadSettings`](./PropertyUploadSettings.brief.md) | no | `null` |  | Opt-in upload source for a column of a RemoteBucket / NativeBucket `{name}RemoteFile` twin, declared in `remoteBucketSettings.additionalColumns`. |
| `slugSettings` | [`PropertySlugSettings`](./PropertySlugSettings.brief.md) | no | `null` |  | Opt-in native slug for a String property: a URL-safe key such as `kucuk-prens`, minted from `sourceFormula` through the shared slugify helper when a record |

## Constraints

`REQUIRED_FIELD_MISSING`, `ENUM_DUPLICATE_VALUE`, `ENUM_MIN_OPTIONS`, `ENUM_NEAR_DUPLICATE_VALUE`, `ENUM_TYPO_VALUE`, `PROPERTY_SOURCE_MUTEX`, `PROPERTY_UPLOAD_FIELD_OUTSIDE_BUCKET_TWIN`, `RELATION_DB_FOREIGN_KEY_BLOCKS_HARD_DELETE`, `RELATION_SETNULL_ON_REQUIRED_FK`, `RELATION_SETNULL_ON_REQUIRED_RELATION`, `SESSION_PARAM_UNKNOWN`

Messages and fixes: the full page.

Example, migration and notes: the full page.
