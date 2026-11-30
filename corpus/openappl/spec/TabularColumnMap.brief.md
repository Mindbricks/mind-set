# TabularColumnMap (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [TabularColumnMap.md](./TabularColumnMap.md) · Ontology: [TabularColumnMap in Part 1](../ontology/TabularColumnMap.md)

One column of a tabular import or export.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `property` | `String` | no |  |  | The data-model property this column maps to (import) or copies (export). |
| `header` | `String` | no |  |  | The column title in the file. |
| `value` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript computing the cell. |
| `valueMap` | `Any` | no |  |  | Import only. |
| `format` | `String` | no |  |  | Export only, xlsx: the Excel number / date format applied to the column's cells, e.g. `#,##0.00`, `0%`, `yyyy-mm-dd`, `dd.mm.yyyy hh:mm`. |
| `width` | `Integer` | no |  |  | Export only, xlsx: the column width in characters. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
