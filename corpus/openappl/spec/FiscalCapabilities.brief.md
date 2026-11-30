# FiscalCapabilities (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [FiscalCapabilities.md](./FiscalCapabilities.md) · Ontology: [FiscalCapabilities in Part 1](../ontology/FiscalCapabilities.md)

Per-entry capability flags for a FiscalProvider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportsClearance` | `Boolean` | no |  |  | The authority approves the document BEFORE it is valid (clearance regimes: DIAN, NF-e). |
| `supportsExchange` | `Boolean` | no |  |  | The document travels to the recipient THROUGH the network (exchange regimes: Turkish e-invoice, SdI, KSeF). |
| `supportsReporting` | `Boolean` | no |  |  | Document data is reported TO the authority after issuance (reporting regimes: Turkish e-archive, NAV). |
| `supportsValidation` | `Boolean` | no |  |  | Provider can pre-validate a document against the network's schema and business rules before submission. |
| `supportsSigning` | `Boolean` | no |  |  | Provider applies the legally required signature or seal itself. |
| `supportsCancellation` | `Boolean` | no |  |  | Provider can cancel an accepted document through the network's cancellation or objection flow. |
| `supportsCreditNote` | `Boolean` | no |  |  | Provider can submit credit notes / corrective documents referencing an accepted document. |
| `supportsStatusQuery` | `Boolean` | no |  |  | Provider can be POLLED for document status. |
| `supportsInboundDocuments` | `Boolean` | no |  |  | Provider can fetch documents ADDRESSED TO the seller (incoming invoices). |
| `supportsArchiving` | `Boolean` | no |  |  | Provider offers legally compliant long-term archiving of submitted documents. |
| `supportsBuyerLookup` | `Boolean` | no |  |  | Provider can answer whether a tax id belongs to a registered network user (Turkey: is the buyer an e-invoice taxpayer?). |
| `webhookStyle` | `FiscalWebhookStyle` | no |  | `hmac`, `signature`, `none` | Signature verification style used by this provider's inbound webhooks, when it has any. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
