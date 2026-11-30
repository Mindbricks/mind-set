# InvoicingConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [InvoicingConfig.md](./InvoicingConfig.md) · Ontology: [InvoicingConfig in Part 1](../ontology/InvoicingConfig.md)

Configuration for provider-neutral accounts-receivable invoicing on a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Name of the configured InvoiceProvider that is the SYSTEM OF RECORD for this object's invoices. |
| `sourceObjectName` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | no |  |  | Optional: the same-service DataObject this invoice is issued FROM (e.g. the order). |
| `issuePolicy` | `InvoiceIssuePolicy` | no | `"manual"` | `manual`, `onPaymentCaptured`, `onSourceCreate`, `onSubscriptionInvoicePaid` | Declarative creation/finalization trigger — codegen wires the dispatcher accordingly, the designer never writes imperative glue. `manual` (default): invoices |
| `issueCondition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript guard evaluated before an automatic issuePolicy trigger fires (e.g. only issue a legal invoice for B2B buyers). |
| `customerProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property on this object referencing the buyer — an auth user id or a customer/party record reference. |
| `amountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding the invoice total, for objects whose total is not derived from lines. |
| `vatRateStaticValue` | `Double` | no |  |  | Optional static VAT rate (percent, e.g. 20) for RELATION-LESS invoice objects — the single implicit line built from amountProperty. |
| `vatRateProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property ON THIS OBJECT holding the VAT rate (percent) for the relation-less single implicit line — the dynamic twin of vatRateStaticValue (both set |
| `vatExemptionCodeProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property ON THIS OBJECT holding the GIB KDV exemption reason CODE of the relation-less single implicit line - the twin |
| `vatExemptionReasonProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property ON THIS OBJECT holding the exemption reason TEXT that pairs vatExemptionCodeProperty on the relation-less single implicit line. |
| `currencyProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property on this object that holds the invoice currency. |
| `currencyStaticValue` | `String` | no |  |  | Static currency fallback — applies only when currencyProperty is unset or resolves to nothing on the row. |
| `dueDateProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding the payment due date stamped onto open invoices. |
| `statusProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property on this object that MIRRORS the invoice status (draft \| open \| paid \| partially_paid \| voided \| uncollectible). |
| `invoiceLineRelation` | [`InvoiceLineRelation`](./InvoiceLineRelation.brief.md) | no |  |  | How this object relates to its LINE ITEM object — the editable SOURCE of invoice lines. |
| `numbering` | [`InvoiceNumberingConfig`](./InvoiceNumberingConfig.brief.md) | no |  |  | Invoice numbering configuration (series / prefix / reset period). |
| `collection` | [`InvoiceCollectionConfig`](./InvoiceCollectionConfig.brief.md) | no |  |  | How finalized invoices are collected: sent to the customer to be paid later (`sendInvoice`, with daysUntilDue deriving the due date), or charged automatically |
| `lifecycleHooks` | [`InvoiceLifecycleHook`](./InvoiceLifecycleHook.brief.md)[] | no |  |  | Designer-authored MScript handlers fired as the invoice state machine advances (afterInvoiceFinalized, afterInvoicePaid, afterInvoiceVoided |
| `publishLifecycleEvents` | `Boolean` | no | `false` |  | Opt-in (default false; only a literal `true` on an ACTIVE invoicing block counts) that makes the generated invoice layer publish this object's normalized |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `INVOICE_ISSUE_POLICY_NO_PAYMENT_PATH`, `INVOICE_LINE_OBJECT_NOT_FOUND`, `INVOICE_LINE_VAT_CONVENTION_MISMATCH`, `INVOICE_LINE_VAT_INCLUSIVE_WITHOUT_RATE`, `INVOICE_SOURCE_OBJECT_NOT_FOUND`, `INVOICE_VAT_BINDING_CONFLICT`, `INVOICE_VAT_BINDING_WITH_LINE_RELATION`, `INVOICE_VAT_EXEMPTION_BINDING_WITH_LINE_RELATION`, `INVOICE_VAT_EXEMPTION_REASON_WITHOUT_CODE`, `INVOICE_VAT_RATE_OUT_OF_RANGE`

Messages and fixes: the full page.
