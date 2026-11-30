# InvoiceProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [InvoiceProvidersSettings.md](./InvoiceProvidersSettings.md) · Ontology: [InvoiceProvidersSettings in Part 1](../ontology/InvoiceProvidersSettings.md)

Container for invoice provider configurations — the backends that issue, number, finalize and collect legal/commercial invoices for the project's invoicing-enabled data objects.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `invoiceProviders` | [`InvoiceProvider`](./InvoiceProvider.brief.md)[] | no |  |  | List of configured invoice providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
