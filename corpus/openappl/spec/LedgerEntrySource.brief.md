# LedgerEntrySource (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerEntrySource.md](./LedgerEntrySource.md) · Ontology: [LedgerEntrySource in Part 1](../ontology/LedgerEntrySource.md)

Configures the source-reference column and optional owner/source uniqueness of credited lots.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `referenceProperty` | `String` | no | `"sourceRef"` |  | Name of the generated lot column carrying the originating business reference. |
| `unique` | `Boolean` | no | `true` |  | When true (the default), the framework adds a unique (owner, sourceRef) index on the lots — the same business source cannot credit the same owner twice. |
| `sourceTypeProperty` | `String` | no | `"sourceType"` |  | Optional name of a generated lot column carrying the source's type discriminator. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
