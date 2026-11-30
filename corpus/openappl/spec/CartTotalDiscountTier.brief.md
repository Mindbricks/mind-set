# CartTotalDiscountTier (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartTotalDiscountTier.md](./CartTotalDiscountTier.md) · Ontology: [CartTotalDiscountTier in Part 1](../ontology/CartTotalDiscountTier.md)

A single tier in cart total discount promotion.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The tier's identifying name (e.g. 'over-100'). |
| `minCartTotal` | `Double` | no | `100` |  | Minimum cart total to activate this tier. |
| `discountPercent` | `Double` | no | `10` |  | Static promotion value currently not applied by generated services. |
| `discountAmount` | `Double` | no | `0` |  | Fixed discount amount to apply. |
| `customerMessage` | `String` | no | `"10% off orders over $100!"` |  | Static promotion value currently not applied by generated services. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
