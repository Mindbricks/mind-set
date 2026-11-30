# InvoiceNumberingConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [InvoiceNumberingConfig.md](./InvoiceNumberingConfig.md) · Ontology: [InvoiceNumberingConfig in Part 1](../ontology/InvoiceNumberingConfig.md)

Invoice numbering configuration for an invoicing-enabled DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `series` | `String` | no |  |  | Named series key the sequence counter is scoped by (e.g. 'A'). |
| `prefix` | `String` | no |  |  | Literal prefix prepended to the formatted number on the rendered invoice (e.g. 'INV-'). |
| `resetPeriod` | `InvoiceNumberingResetPeriod` | no | `"never"` | `never`, `yearly`, `monthly` | When the sequence counter resets: never (default), yearly, or monthly. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
