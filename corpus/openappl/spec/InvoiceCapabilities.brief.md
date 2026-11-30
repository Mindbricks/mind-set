# InvoiceCapabilities (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [InvoiceCapabilities.md](./InvoiceCapabilities.md) · Ontology: [InvoiceCapabilities in Part 1](../ontology/InvoiceCapabilities.md)

Per-entry capability flags for an InvoiceProvider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportsFinalization` | `Boolean` | no |  |  | Provider distinguishes DRAFT from FINALIZED invoices — a finalized invoice is immutable and legally numbered. |
| `supportsCollection` | `Boolean` | no |  |  | Provider can collect payment for the invoice itself (send-and-collect or charge-automatically flows). |
| `supportsCreditNotes` | `Boolean` | no |  |  | Provider can issue credit notes / corrective invoices against a finalized invoice. |
| `supportsPartialPayments` | `Boolean` | no |  |  | Provider tracks partial payments against an invoice balance rather than a single paid/unpaid flag. |
| `supportsCustomerBalance` | `Boolean` | no |  |  | Provider keeps a per-customer running balance (credits, overpayments) that invoices can draw on. |
| `supportsVoid` | `Boolean` | no |  |  | Provider can VOID a finalized invoice (a legal cancellation that keeps the number). |
| `supportsPdfRendering` | `Boolean` | no |  |  | Provider renders a PDF document for the invoice that the framework can fetch and store/serve. |
| `supportsNumbering` | `Boolean` | no |  |  | Provider owns the legal invoice-number sequence. |
| `webhookStyle` | `InvoiceWebhookStyle` | no |  | `hmac`, `signature`, `none` | Signature verification style used by this provider's inbound webhooks, when it has any. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
