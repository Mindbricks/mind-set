# BusinessApiQuery (brief)

**Level:** `chapter` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [BusinessApiQuery.md](./BusinessApiQuery.md) · Ontology: [BusinessApiQuery in Part 1](../ontology/BusinessApiQuery.md)

Data-access shape of a `BusinessApi` (section): the select / where / data clauses plus delete / get / list / pagination options that drive the API's primary data-object query.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `selectClause` | [`SelectClauseSettings`](./SelectClauseSettings.brief.md) | no |  |  | Specifies which fields will be selected from the main data object during a `get` or `list` operation. |
| `dataClauseItems` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | Lists every dataClause field the framework writes at create / update time, with the value MScript that produces it. |
| `whereClause` | [`WhereClauseSettings`](./WhereClauseSettings.brief.md) | no |  |  | Defines the criteria used to locate the target record(s) for the main operation. |
| `deleteOptions` | [`DeleteOptions`](./DeleteOptions.brief.md) | no |  |  | Contains settings specific to `delete` type APIs, such as soft-delete configurations or cascade options. |
| `getOptions` | [`GetOptions`](./GetOptions.brief.md) | no |  |  | Contains settings specific to `get` type APIs, such as instance enrichment, fallback behaviors, or object caching. |
| `listOptions` | [`ListOptions`](./ListOptions.brief.md) | no |  |  | Defines list-specific options including filtering logic, default sorting, and result customization for APIs that return multiple records. |
| `paginationOptions` | [`PaginationOptions`](./PaginationOptions.brief.md) | no |  |  | Contains settings to configure pagination behavior for `list` APIs (default page size, keyset `cursorMode`, and the `unpaged` opt-out). |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
