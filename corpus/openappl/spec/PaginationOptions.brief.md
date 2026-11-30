# PaginationOptions (brief)

**Level:** `section` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [PaginationOptions.md](./PaginationOptions.md) · Ontology: [PaginationOptions in Part 1](../ontology/PaginationOptions.md)

Defines how pagination is handled in list-type Business APIs.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `paginationEnabled` | `Boolean` | no |  |  | RETIRED and IGNORED. |
| `defaultPageRowCount` | `Integer` | no |  |  | Default page size (rows per page) applied when the caller does not send a `pageSize` (or legacy `pageRowCount`) request parameter. |
| `cursorMode` | `Boolean` | no |  |  | Opt this list api into KEYSET (cursor) pagination instead of page/offset. |
| `unpaged` | `Boolean` | no |  |  | Opt this list api OUT of pagination. |

## Constraints

No rule beyond the property types is attributed to this pattern.
