# CartQuantityDiscountTier (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartQuantityDiscountTier.md](./CartQuantityDiscountTier.md) · Ontology: [CartQuantityDiscountTier in Part 1](../ontology/CartQuantityDiscountTier.md)

A single tier in cart quantity discount promotion.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The tier's identifying name (e.g. 'bulk-5'). |
| `minQuantity` | `Integer` | no | `4` |  | Minimum total items to activate this tier. |
| `discountPercent` | `Double` | no | `5` |  | Static promotion value currently not applied by generated services. |
| `discountAmount` | `Double` | no | `0` |  | Fixed discount amount to apply. |
| `customerMessage` | `String` | no | `"5% off when buying 3+ items"` |  | Static promotion value currently not applied by generated services. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
