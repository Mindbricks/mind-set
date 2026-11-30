# InvoiceLineRelation (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [InvoiceLineRelation.md](./InvoiceLineRelation.md) · Ontology: [InvoiceLineRelation in Part 1](../ontology/InvoiceLineRelation.md)

How an invoicing-enabled object relates to its line item object (provider-neutral sibling of StripeOrderItemRelation).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasLineItemRelation` | `Boolean` | yes |  |  | Declared invoice-to-line-item activation switch, default false. |
| `lineItemObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | no |  |  | Line item data object name. |
| `invoiceForeignKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the current (invoicing-enabled) object that provides the value used to match line items. |
| `lineItemLocalKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the line item object that stores the relation value to this object. |
| `quantityProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the line item object that stores the line quantity. |
| `unitPriceProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the line item object that stores the unit price. |
| `descriptionProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the line item object that stores the human-readable line description shown on the invoice. |
| `lineTotalProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property holding the NET line total AFTER the discount and before VAT - the same field the shopping cart writes as lineTotal in both of its VAT modes. |
| `discountAmountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property holding the per-line discount amount. |
| `discountReasonProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: string property holding the per-line discount reason. |
| `vatRateProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property holding the per-line VAT rate. |
| `vatExemptionCodeProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property of the line item object holding the line's GIB KDV exemption reason CODE - product data the merchant knows, e.g. 335 for printed books |
| `vatExemptionReasonProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property of the line item object holding the exemption reason TEXT that pairs vatExemptionCodeProperty. |
| `vatAmountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property holding the per-line VAT amount. |
| `finalTotalProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property holding the final per-line total (after discount, including VAT). |
| `pricesIncludeVat` | `Boolean` | no | `false` |  | Whether the bound unit prices (and discounts) are VAT-INCLUSIVE, the convention of a Turkish B2C catalogue and of a cart |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
