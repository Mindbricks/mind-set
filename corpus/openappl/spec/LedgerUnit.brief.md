# LedgerUnit (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerUnit.md](./LedgerUnit.md) · Ontology: [LedgerUnit in Part 1](../ontology/LedgerUnit.md)

The ledger's unit of account. `name` labels the unit (points, credits, cents, stock units); amounts are integers at a fixed-point scale.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Name of the unit of account (e.g. 'points', 'credits', 'cents'). |
| `scale` | `Integer` | no |  |  | Global fixed-point scale for the whole ledger — the integer amounts stored are `real value × scale` (100 = two decimal places; 1 = whole units). |
| `scaleProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Owner-row column (PropRefer into the decorated object) carrying the per-asset fixed-point scale, for multi-asset dividers where each owner row is one asset. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
