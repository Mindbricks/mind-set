# CartDiscountConfig (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartDiscountConfig.md](./CartDiscountConfig.md) · Ontology: [CartDiscountConfig in Part 1](../ontology/CartDiscountConfig.md)

Configuration for discount handling.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportType` | `DiscountSupportType` | no | `"itemLevel"` | `none`, `cartLevel`, `itemLevel`, `bothLevels` | Declared supported discount level, schema default itemLevel. |
| `allocationMode` | `DiscountAllocationMode` | no | `"proportional"` | `proportional`, `byQuantity`, `lastItem`, `customRule` | Declared allocation policy for cart-level discounts. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
