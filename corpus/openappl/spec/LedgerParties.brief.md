# LedgerParties (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerParties.md](./LedgerParties.md) · Ontology: [LedgerParties in Part 1](../ontology/LedgerParties.md)

Names of the generated party-reference columns on the movement rows: earn carries a SOURCE ref (what granted the value), consume/reserve carry a TARGET ref (what the value was spent on).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `source` | [`LedgerPartyRef`](./LedgerPartyRef.brief.md) | no |  |  | Column names for the SOURCE side (set by earn; also stored on the lot). |
| `target` | [`LedgerPartyRef`](./LedgerPartyRef.brief.md) | no |  |  | Column names for the TARGET side (set by consume/reserve). |

## Constraints

No rule beyond the property types is attributed to this pattern.
