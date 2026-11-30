# ListOptions (brief)

**Level:** `section` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListOptions.md](./ListOptions.md) · Ontology: [ListOptions in Part 1](../ontology/ListOptions.md)

Behavioral options for Business APIs of type `list`.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `QueryCache` | `const { QueryCache } = require("common")` | One cached list answer of `listOptions.queryCache` | nodejs |
| `QueryCacheInvalidator` | `const { QueryCacheInvalidator } = require("common")` | Flush the `listOptions.queryCache` answers a write can have changed | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `totalCount` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript for list APIs only, evaluated after afterMainListOperation. |
| `listSortBy` | [`SortByItem`](./SortByItem.brief.md)[] | no |  |  | Sort order definitions for the result set. |
| `listOrderSets` | [`ListOrderSet`](./ListOrderSet.brief.md)[] | no |  |  | Named alternative orders for this list, each `{ key, sortBy: SortByItem[] }`. |
| `listOrderSelector` | `String` | no |  |  | The name of one of this api's declared `requestParameters` whose request value selects an entry of `listOrderSets` by `key`. |
| `listGroupBy` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | RETIRED — leave this empty. |
| `topPick` | `Integer` | no |  |  | Optional maximum number of sorted records to consider for this list API. |
| `queryCache` | `Boolean` | yes |  |  | Author `queryCache` as the boolean `true`. |
| `setAsRead` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | RETIRED — leave this empty. |
| `permissionFilters` | [`ListPermissionFilter`](./ListPermissionFilter.brief.md)[] | no |  |  | Optional filter array that applies permission constraints to the query dynamically based on session or object roles. |
| `membershipFilters` | [`ListMembershipFilter`](./ListMembershipFilter.brief.md)[] | no |  |  | An array for membership settings to filter to the WHERE clause of the list. |
| `searchFilter` | [`ListSearchFilter`](./ListSearchFilter.brief.md) | no |  |  | A ListSearchFilter object that collects an id list from ElasticSearch main object index search and appends to the where clause so that db select is done |
| `jointFilters` | [`ListJointFilterSettings`](./ListJointFilterSettings.brief.md) | no |  |  | A setting for one or more ListJointFilter to filter the list result with a criteria in a joined data object, more than one filters will be combined by (AND) |
| `runtimeFilters` | [`ListRuntimeFilterSettings`](./ListRuntimeFilterSettings.brief.md) | no |  |  | Runtime filter / sort / search / saved-filter behavior for this list API. |
| `queryFiltersActive` | `Boolean` | no | `true` |  | When set to true, the compiler automatically add filter parameters (the properties that have filter settings enabled) to the request query, and add whereClause |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `LIST_ORDER_SELECTOR_REQUIRED`, `LIST_ORDER_SELECTOR_SHADOWS_RUNTIME_SORT`, `LIST_ORDER_SELECTOR_UNKNOWN`, `LIST_ORDER_SET_EMPTY`, `LIST_ORDER_SET_ENUM_VALUE_UNMAPPED`, `LIST_ORDER_SET_KEY_UNREACHABLE`, `LIST_ORDER_SETS_REQUIRED`, `LIST_TOTAL_COUNT_CURSOR_INCOMPATIBLE`, `LIST_TOTAL_COUNT_REQUIRES_LIST`

Messages and fixes: the full page.

Example, migration and notes: the full page.
