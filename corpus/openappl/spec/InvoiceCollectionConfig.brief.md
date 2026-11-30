# InvoiceCollectionConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [InvoiceCollectionConfig.md](./InvoiceCollectionConfig.md) · Ontology: [InvoiceCollectionConfig in Part 1](../ontology/InvoiceCollectionConfig.md)

How finalized invoices on an invoicing-enabled DataObject are collected. `sendInvoice` (the default) issues the invoice to the customer and waits for payment within daysUntilDue; `chargeAutomatically` charges a stored payment method at finalize time and requires the bound InvoiceProvider to have capabilities.supportsCollection=true (in practice: stripe).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `collectionMethod` | `InvoiceCollectionMethod` | no | `"sendInvoice"` | `sendInvoice`, `chargeAutomatically` | 'sendInvoice' — the invoice is delivered to the customer and paid later; the invoice opens with a due date. 'chargeAutomatically' — the provider charges |
| `daysUntilDue` | `Integer` | no |  |  | Days between issue date and due date under sendInvoice collection. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
