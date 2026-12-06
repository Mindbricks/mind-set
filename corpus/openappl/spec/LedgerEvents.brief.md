# LedgerEvents (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerEvents.md](./LedgerEvents.md) · Ontology: [LedgerEvents in Part 1](../ontology/LedgerEvents.md)

Event emission for the ledger.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `prefix` | `String` | no |  |  | CodeName prefix for the ledger's event topics. |
| `publishBalanceChanged` | `Boolean` | no | `false` |  | Implemented by nodejs, java, dotnet, python and rust: when true, each committed ledger operation publishes `<prefix>.balance.changed` through ServicePublisher. |
| `secure` | `Boolean` | no | `false` |  | When true, the ledger's events are Ed25519-signed by the project (publish side) and signature-verified by framework consumers (subscribe side). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
