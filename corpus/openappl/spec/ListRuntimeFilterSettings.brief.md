# ListRuntimeFilterSettings (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListRuntimeFilterSettings.md](./ListRuntimeFilterSettings.md) · Ontology: [ListRuntimeFilterSettings in Part 1](../ontology/ListRuntimeFilterSettings.md)

Per-list-API runtime filter behavior.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `filtersEnabled` | `Boolean` | no | `false` |  | When true, the API accepts a structured `filters` POST body with operator-based per-field criteria. |
| `searchEnabled` | `Boolean` | no | `false` |  | When true, the API accepts a runtime `?q=` query parameter for full-text search across fields configured in `searchedFields`. |
| `sortEnabled` | `Boolean` | no | `false` |  | When true, the API accepts runtime `?sortBy=&sortOrder=` query parameters. |
| `savedFiltersEnabled` | `Boolean` | no | `false` |  | When true, the api-layer auto-generates three auxiliary endpoints next to this API at <routePath>/filters (GET, POST) and <routePath>/filters/:filterId |
| `allowedFields` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | Optional explicit allow-list of fields the runtime filter body may target; a declared list is used verbatim (the validator warns, RUNTIME_FILTER_SECRET_FIELD |
| `allowedSortFields` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | Optional explicit allow-list for runtime sort; a declared list is used verbatim. |
| `searchedFields` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | Fields searched by the runtime `?q=` parameter. |
| `allowedOperators` | `RuntimeFilterOperator`[] | no |  | 22 values, see [RuntimeFilterOperator](./ListRuntimeFilterSettings.md#runtimefilteroperator) | Optional explicit subset of the operator vocabulary this API supports. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`, `RUNTIME_FILTER_SECRET_FIELD`, `SEARCH_DISABLED_WITH_FIELDS`, `SEARCH_ENABLED_WITHOUT_FIELDS`, `SEARCH_FIELD_NOT_SEARCHABLE`, `SEARCH_FIELD_UNKNOWN`

Messages and fixes: the full page.
