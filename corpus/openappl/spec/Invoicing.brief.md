# Invoicing (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [Invoicing.md](./Invoicing.md) · Ontology: [Invoicing in Part 1](../ontology/Invoicing.md)

Provider-neutral accounts-receivable invoicing activation for a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectIsAnInvoiceObject` | `Boolean` | yes |  |  | Enables accounts-receivable invoice logic for this object. |
| `configuration` | [`InvoicingConfig`](./InvoicingConfig.brief.md) | no |  |  | The InvoicingConfig describing how this object maps onto the invoice ledger (provider binding, customer/amount/currency bindings, line relation, issue policy |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
