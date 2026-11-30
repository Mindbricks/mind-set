# FileToDataAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FileToDataAction.md](./FileToDataAction.md) · Ontology: [FileToDataAction in Part 1](../ontology/FileToDataAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Parses a tabular file into an array of row objects keyed by data-model property names, and stores `{ rows, rejected, total }` in the action's context property.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fileSource` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript resolving to the file to parse: a Buffer, a base64 string, a utf8 text string, or a bucket reference `{ bucket, storageKey }` (a Remote/Native bucket |
| `inputFormat` | `TabularFormats` | no | `"xlsx"` | `csv`, `tsv`, `xlsx`, `json`, `ndjson` | The tabular format of the file, one of the TabularFormats values. |
| `targetObject` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | The DataObject whose properties the rows are bound to and validated against. |
| `sheetName` | `String` | no |  |  | xlsx only: the worksheet to read. |
| `headerRow` | `Integer` | no | `1` |  | 1-based index of the header row; rows above it are ignored. |
| `delimiter` | `String` | no |  |  | csv only: the field delimiter when it is not a comma (e.g. `;` for locale csv exports). |
| `recordPath` | `String` | no |  |  | json / ndjson: the dot path to the array of records inside a wrapper document, e.g. `data.orders` or `payload.items`. |
| `range` | `String` | no |  |  | xlsx: the cell range holding the table, e.g. `B3:H200`, when the sheet carries a title block or side notes. |
| `columns` | [`TabularColumnMap`](./TabularColumnMap.brief.md)[] | no |  |  | Explicit column bindings. |
| `rowFilter` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript boolean evaluated per RAW row before binding, with `row` (the raw record keyed by header / key) and `rowIndex` in scope. |
| `rowTransform` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript evaluated per RAW row before binding, with `row` and `rowIndex` in scope; its result REPLACES the raw row. |
| `afterParse` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript evaluated ONCE after every row is parsed, with `rows` (the accepted, typed rows), `rejected` and `total` in scope. |
| `maxRows` | `Integer` | no |  |  | Hard cap on the number of data rows read; a file with more rows is rejected with a typed 400 before any row is parsed. |
| `errorRowHandling` | `ErrorRowHandlings` | no | `"collect"` | `collect`, `fail` | collect (default): a row that fails coercion or validation is skipped and listed under `rejected`. fail: the action throws a typed 400 on the first bad row. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `DATA_OBJECT_NOT_FOUND`, `FILE_TO_DATA_COLUMN_PROPERTY_REQUIRED`, `FILE_TO_DATA_DELIMITER_IGNORED`, `FILE_TO_DATA_HEADER_ROW_INVALID`, `FILE_TO_DATA_MAX_ROWS_INVALID`, `FILE_TO_DATA_NO_TARGET_OBJECT`, `FILE_TO_DATA_RANGE_IGNORED`, `FILE_TO_DATA_RANGE_INVALID`, `FILE_TO_DATA_RECORD_PATH_IGNORED`, `FILE_TO_DATA_SHEET_NAME_IGNORED`, `FILE_TO_DATA_SOURCE_REQUIRED`, `FILE_TO_DATA_UNKNOWN_COLUMN_PROPERTY`

Messages and fixes: the full page.

Example, migration and notes: the full page.
