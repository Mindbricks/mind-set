# Contract, page 3: responses, the data contract

One section page of the contract guide. The card [`../contract.md`](../contract.md) holds the steps and one line
per rule (ids `CT3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`contract.md`); the card's section table says which page holds it.

## 4. Responses

### Success

| API type | Body |
|---|---|
| create, get, update, delete | the record at the top level, plus `"_type": "<objectName>"` |
| list | `{ "data": [records], "paging": { "page", "pageSize", "totalCount", "totalPages" } }` |
| get, update or delete with `apiOptions.onNotFound: "complete"` and no record | 200 with `{}` |
| a write held for moderation | 202 with `{ "moderation": { "id", "status", "message" } }` |

- There is no wrapper object and no status field in a success body.
- `query.selectClause.selectProperties` limits the record to those properties plus `id`
  and `_type`. `selectJoins` embed a related record under the join's name.
- A get or list with `dataViewName` returns the view's document instead of the record.
- Values added by `AddToResponseAction` appear at the top level, beside the record or
  beside `data` and `paging`.
- `actionFailures: [{ "action", "error", "retryable"?, "errorCode"? }]` appears only when
  a post-write action failed after the write committed. The write happened; show the
  result and treat the failure as a warning.

### Paging

- Send `page` (from 1) and `pageSize` (1 to 1000); `pageNumber` and `pageRowCount` are
  accepted aliases. The default page size is the API's
  `paginationOptions.defaultPageRowCount`, else 25.
- With `paginationOptions.cursorMode: true`, send `cursor` and read
  `paging.nextCursor` (null at the end); there is no total.
- With `paginationOptions.unpaged: true`, the whole set comes back on one page.
- Sorting is the API's `listSortBy`; runtime `sortBy`, `sortOrder` and `q` work only when
  the API's runtime filters enable them.

### Errors

Every error is an RFC 9457 problem document (`Content-Type: application/problem+json`):

```json
{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "order not found",
  "errorCode": "NOT_FOUND",
  "requestId": "6f1c..."
}
```

- Branch on `status` and `errorCode`, never on `detail` (it is for people, and is
  translated by `Accept-Language`).
- `retryable: true` marks a transient failure (a dependency is down). Retry those only.
- `errors` carries per-field validation errors when there are several.
- Default codes: 400 `BAD_REQUEST`, 401 `UNAUTHORIZED`, 402 `PAYMENT_REQUIRED`, 403
  `FORBIDDEN`, 404 `NOT_FOUND`, 409 `CONFLICT`, 413 `CONTENT_TOO_LARGE`, 422
  `VALIDATION_ERROR`, 429 `TOO_MANY_REQUESTS`, 500 `INTERNAL_ERROR`, 503
  `SERVICE_UNAVAILABLE`. Specific codes (for example `RELATION_RESTRICTED`,
  `IDEMPOTENCY_KEY_INCONSISTENCY`) replace the default.

## 5. The data contract

A record on the wire has the object's declared properties plus the system fields:

| Field | On the wire |
|---|---|
| `id` | string: a UUID on a relational store, a 24-hex id on a document store |
| `createdAt`, `updatedAt` | ISO 8601 UTC with milliseconds |
| `isActive` | boolean, on soft-delete objects; a deleted record has `false` |
| `<tenantName>Id` | the tenant id, on tenant-scoped objects |
| `_type` | the object name |

Property types map as follows:

| OpenAPPL type | JSON |
|---|---|
| `ID`, `String`, `Text` | string |
| `Integer`, `Short`, `Double`, `Float`, `Decimal` | number (`Decimal` rounded to its scale) |
| `Boolean` | boolean |
| `Date` | ISO 8601 string |
| `Enum` | string, one of `enumOptions` |
| `Object` | any JSON value |
| `GeoPoint`, `GeoRoute`, `GeoArea` | GeoJSON geometry |
| `isArray: true` | an array of the type |

Never expect a property marked `basicSettings.hashed` or `isSecret`, or a bookkeeping
column such as `_archivedAt`: they are removed from every response and every event.
