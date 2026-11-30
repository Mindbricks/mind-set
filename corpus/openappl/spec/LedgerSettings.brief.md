# LedgerSettings (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerSettings.md](./LedgerSettings.md) · Ontology: [LedgerSettings in Part 1](../ontology/LedgerSettings.md)

Append-only-ledger activation for a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectOwnsALedger` | `Boolean` | no | `false` |  | Enables the append-only ledger for this object. |
| `configuration` | [`LedgerConfig`](./LedgerConfig.brief.md) | no |  |  | The LedgerConfig describing the ledger's unit, balance contract, consumption policy, parties, source refs, maturity, expiry, reservations, extra columns |

## Constraints

No rule beyond the property types is attributed to this pattern.

Example, migration and notes: the full page.
