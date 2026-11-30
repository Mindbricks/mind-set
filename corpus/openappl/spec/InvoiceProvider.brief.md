# InvoiceProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [InvoiceProvider.md](./InvoiceProvider.md) · Ontology: [InvoiceProvider in Part 1](../ontology/InvoiceProvider.md)

A named invoice provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `InvoiceProviderType` | no | `"internal"` | 10 values, see [InvoiceProviderType](./InvoiceProvider.md#invoiceprovidertype) | The backend provider implementation. |
| `integrationName` | `String` | no |  |  | BRIDGE brands only (sap, dynamics365, netsuite, logoTiger): the name of the `projectSettings.enterpriseIntegrationsSettings.enterpriseIntegrations[]` entry |
| `capabilities` | [`InvoiceCapabilities`](./InvoiceCapabilities.brief.md) | no |  |  | Per-entry capability flags. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of provider-specific credentials and settings — NATIVE brands only. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `UNIQUE_INVOICE_PROVIDER_NAME`

Messages and fixes: the full page.
