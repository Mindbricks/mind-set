# SheetCell (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SheetCell.md](./SheetCell.md) · Ontology: [SheetCell in Part 1](../ontology/SheetCell.md)

One free cell of an exported worksheet: any address, any MScript.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `address` | `String` | yes |  |  | The cell address, e.g. `B1` or `F2`. |
| `value` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript for the cell value, with `rows` (the rows being written) in scope; a number stays a number, a Date a date, a string starting with `=` is written |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
