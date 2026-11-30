# LedgerPartyRef (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerPartyRef.md](./LedgerPartyRef.md) · Ontology: [LedgerPartyRef in Part 1](../ontology/LedgerPartyRef.md)

Column names for one party side of a movement.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `idProperty` | `String` | no |  |  | Name of the generated column carrying the party's id value (metadata, not a relation). |
| `typeProperty` | `String` | no |  |  | Name of the generated column carrying the party's type discriminator (e.g. 'order', 'promotion', 'refund', 'payout'). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
