# InvoiceAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [InvoiceAction.md](./InvoiceAction.md) · Ontology: [InvoiceAction in Part 1](../ontology/InvoiceAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Drives the accounts-receivable invoice lifecycle for an invoicing-enabled DataObject through the generated per-object InvoiceManager. `operation` picks the step: create (draft from the source row, line snapshot through invoiceLineRelation), finalize (number assignment, draft → open), void, or applyPayment (allocation + the partially_paid/paid transition).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `operation` | `InvoiceOperation` | no | `"create"` | `create`, `finalize`, `void`, `applyPayment`, `creditNote` | The invoice lifecycle operation to perform: create \| finalize \| void \| applyPayment \| creditNote. creditNote issues a credit adjustment; its result |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.invoiceProvidersSettings.invoiceProviders[].name — a design-time capability check. |
| `sourceIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=create: property holding the SOURCE row id the invoice is issued from (invoicing.configuration.sourceObjectName, or the invoicing object itself). |
| `invoiceIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Required for finalize / void / applyPayment / creditNote: property holding the invoice id to operate on - the `providerInvoiceId` of a NormalizedInvoiceDetail |
| `amountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=applyPayment or creditNote: required property holding a positive amount in major units. |
| `paymentRefProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=applyPayment: optional property holding the payment reference (provider intent id, bank transfer reference, receipt no). |
| `reasonProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=void or creditNote: optional property holding the reason. |
| `idempotencyKeyProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=creditNote: optional property holding the complete idempotency key. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `INVOICE_ACTION_CREDIT_NOTES_UNSUPPORTED`, `INVOICE_ACTION_MISSING_AMOUNT`, `INVOICE_ACTION_MISSING_INVOICE_ID`, `INVOICE_ACTION_PROVIDER_MISMATCH`, `INVOICING_NOT_CONFIGURED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
