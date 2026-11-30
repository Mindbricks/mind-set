# SheetLayout (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SheetLayout.md](./SheetLayout.md) · Ontology: [SheetLayout in Part 1](../ontology/SheetLayout.md)

The layout of an exported xlsx worksheet around the data table.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `title` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript for a title written in the first cell of the start column, two rows above the header (the row between stays empty), bold and larger; `rows` in scope. |
| `startCell` | `String` | no |  |  | Where the header row starts, e.g. `B3`. |
| `headerStyle` | `SheetHeaderStyles` | no | `"bold"` | `none`, `bold` | One of the SheetHeaderStyles values. |
| `freezeHeader` | `Boolean` | no | `true` |  | Freeze the rows above and including the header so it stays visible while scrolling. |
| `autoFilter` | `Boolean` | no | `true` |  | Put an Excel auto filter on the header row. |
| `columnWidths` | `SheetColumnWidths` | no | `"auto"` | `auto`, `none` | One of the SheetColumnWidths values; a column's own `width` overrides it. |
| `totals` | [`SheetTotal`](./SheetTotal.brief.md)[] | no |  |  | Totals-row cells written directly under the table as formulas over the column's data range. |
| `cells` | [`SheetCell`](./SheetCell.brief.md)[] | no |  |  | The free area: any cell, any MScript. |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
