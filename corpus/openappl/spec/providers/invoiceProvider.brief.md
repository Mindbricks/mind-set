# Provider catalog: invoiceProvider (brief)

Full page: [invoiceProvider.md](./invoiceProvider.md)

Entries of this family are written with [`InvoiceProvider`](../InvoiceProvider.brief.md); the keys below are what an entry's `configuration` takes, per `provider` brand.

**Behaviour rules:** what every compiler must do for this family beyond the keys (webhook signatures, field rules, documented quirks) is in [invoiceProvider behaviour](../../guides/providers/invoice.md).

## Environment names

| Prefix | Key style |
| --- | --- |
| `INVOICE_PROVIDER` | `upperSnake` |

## Brands

| Brand | Keys | Required | Secret |
| --- | --- | --- | --- |
| [`internal`](#internal) | 0 | 0 | 0 |
| [`stripe`](#stripe) | 2 | 2 | 2 |
| [`logoIsbasi`](#logoisbasi) | 3 | 3 | 1 |
| [`mikro`](#mikro) | 3 | 2 | 1 |
| [`parasut`](#parasut) | 5 | 3 | 3 |
| [`custom`](#custom) | 2 | 1 | 1 |

## Credentials

| Entry | Value |
| --- | --- |
| `overlayFamily` | invoice |
| `credentialSets` | true |
| `credentialModes` | ["auto","sandbox","live"] |
| `mockCredentialMode` | refused |
| `mockBrand` |  |
| `liveDetection` | none |
| `credentialScopes` | ["saas"] |
| `scopeField` |  |

## Brand status

| Entry | status | transport | phase | note | platforms |
| --- | --- | --- | --- | --- | --- |
| `internal` | shipped | native | Faz 1b | Framework-native invoicing - issues, numbers and stores invoices itself, no credentials. |  |
| `stripe` | shipped | native | Faz 2 | Stripe Invoicing as an external system of record, mirrored into the local ledger. |  |
| `logoIsbasi` | roadmap | native | Faz 3.5 - TR cloud accounting adapters | Catalogued credential keys are final; the adapter has not shipped. |  |
| `mikro` | roadmap | native | Faz 3.5 - TR cloud accounting adapters | The CLOUD product. |  |
| `parasut` | roadmap | native | Faz 3.5 - TR cloud accounting adapters | Catalogued credential keys are final; the adapter has not shipped. |  |
| `custom` | bringYourOwn | native | n/a | The escape hatch: the project registers its own adapter factory for this brand, so the framework ships none on purpose. |  |
| `sap` | roadmap | bridge | Faz 4+ - bridge brands, a semantic layer on the EnterpriseBridge seams (ADR sec. 9) | One invoice brand, two SAP Gateway platforms - the named enterprise integration decides which. | ["sapS4Hana","sapEcc"] |
| `dynamics365` | roadmap | bridge | Faz 4+ - bridge brands, a semantic layer on the EnterpriseBridge seams (ADR sec. 9) | Pairs one-to-one with the dynamics365 enterprise platform. | ["dynamics365"] |
| `netsuite` | roadmap | bridge | Faz 4+ - bridge brands, a semantic layer on the EnterpriseBridge seams (ADR sec. 9) | Pairs one-to-one with the netsuite enterprise platform, itself an anticipated brand whose connector has not shipped. | ["netsuite"] |
| `logoTiger` | roadmap | bridge | Faz 4+ - a Logo connector must reach EnterprisePlatformType first | NO EnterprisePlatformType value exists for Logo yet, so no integrationName can ever satisfy this brand. | [] |

## Webhook provisioning

| Entry | provisioning | shipped | verifiesWith | note |
| --- | --- | --- | --- | --- |
| `stripe` | api-returns-secret | false | webhookSecret | Same Stripe API and the same create-response-only secret as the payment family, but invoice-providers/stripe.ts implements no endpoint-creation call and its |

## internal

## stripe

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `secretKey` | string | yes | yes |  | Stripe secret key (sk_...). |
| `webhookSecret` | string | yes | yes | required for webhook | Stripe webhook signing secret (whsec_...). |

## logoIsbasi

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | Logo Isbasi API client id. |
| `clientSecret` | string | yes | yes | Logo Isbasi API client secret. |
| `firmId` | string |  | yes | Logo Isbasi firm id the invoices are issued under. |

## mikro

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `baseUrl` | string |  | yes | Mikro API base URL. |
| `apiKey` | string | yes | yes | Mikro API key. |
| `companyCode` | string |  |  | Optional company code for multi-company Mikro accounts. |

## parasut

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | Parasut OAuth2 client id. |
| `clientSecret` | string | yes | yes | Parasut OAuth2 client secret. |
| `companyId` | string |  | yes | Parasut company id the invoices are issued under. |
| `username` | string | yes |  | Parasut account username — only for the OAuth2 password grant. |
| `password` | string | yes |  | Parasut account password — only for the OAuth2 password grant. |

## custom

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `baseUrl` | string |  | yes | Custom invoicing service base URL. |
| `apiKey` | string | yes |  | Optional API key. |
