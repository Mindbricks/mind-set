# FreeShippingPromotion (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [FreeShippingPromotion.md](./FreeShippingPromotion.md) · Ontology: [FreeShippingPromotion in Part 1](../ontology/FreeShippingPromotion.md)

Static promotion: Free shipping when cart total exceeds threshold.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Whether this promotion is active. |
| `minCartTotal` | `Double` | no | `100` |  | Minimum cart total (ex-VAT) to qualify for free shipping. |
| `customerMessage` | `String` | no | `"Free shipping on orders over $100!"` |  | Static promotion value currently not applied by generated services. |

## Constraints

No rule beyond the property types is attributed to this pattern.
