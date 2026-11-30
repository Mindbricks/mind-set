# DataToFileAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [DataToFileAction.md](./DataToFileAction.md) · Ontology: [DataToFileAction in Part 1](../ontology/DataToFileAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Converts a given input into a downloadable file such as CSV, JSON, or XLSX.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `inputData` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression that resolves to the content to save. |
| `outputFormat` | `FileFormats` | yes |  | 15 values, see [FileFormats](./DataToFileAction.md#fileformats) | The format of the file to be generated, one of the `FileFormats` enum values (e.g. `json`, `csv`, `xlsx`). |
| `sendToClient` | `Boolean` | yes |  |  | If true, the generated file will be sent to the client as a downloadable attachment in the API response. |
| `fileName` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript for the download / stored file name (without the extension, which follows `outputFormat`), with `rows` (the rows about to be written) in scope, e.g. |
| `columns` | [`TabularColumnMap`](./TabularColumnMap.brief.md)[] | no |  |  | ROWS mode column selection, in output order. |
| `rowFilter` | [`MScript`](./MScript.brief.md) | no |  |  | ROWS mode: an MScript boolean evaluated per row with `item` in scope; rows answering false are left out of the file. |
| `beforeWrite` | [`MScript`](./MScript.brief.md) | no |  |  | ROWS mode: an MScript evaluated ONCE after the column projection, with `rows` (the projected rows, keyed by output header) in scope; its result replaces |
| `sheetName` | `String` | no |  |  | ROWS mode, xlsx only: the worksheet name when the rows are a plain array (a `{ sheets }` input names its own sheets). |
| `sheetLayout` | [`SheetLayout`](./SheetLayout.brief.md) | no |  |  | ROWS mode, xlsx only: how the table is laid out on the worksheet - title, start cell, header style, freeze / filter, widths, a totals row, and `cells`, the free |
| `textOptions` | [`TabularTextOptions`](./TabularTextOptions.brief.md) | no |  |  | ROWS mode, csv / tsv / json / ndjson: delimiter, header row, BOM (Excel opens a UTF-8 csv with Turkish text correctly only with a BOM), json wrapper key |
| `maxRows` | `Integer` | no |  |  | ROWS mode: a hard cap on the number of rows written; extra rows are dropped and the truncation is logged. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`, `DATA_TO_FILE_COLUMN_SOURCE_REQUIRED`, `DATA_TO_FILE_FORMAT_NOT_TABULAR`, `DATA_TO_FILE_INPUT_REQUIRED`, `DATA_TO_FILE_MAX_ROWS_IGNORED`, `DATA_TO_FILE_MAX_ROWS_INVALID`, `DATA_TO_FILE_SHEET_LAYOUT_IGNORED`, `DATA_TO_FILE_SHEET_NAME_IGNORED`, `DATA_TO_FILE_TEXT_OPTIONS_IGNORED`, `DATA_TO_FILE_TOTALS_COLUMN_UNKNOWN`

Messages and fixes: the full page.

Example, migration and notes: the full page.
