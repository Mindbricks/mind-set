# CartTotalDiscountPromotion (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartTotalDiscountPromotion.md](./CartTotalDiscountPromotion.md) · Ontology: [CartTotalDiscountPromotion in Part 1](../ontology/CartTotalDiscountPromotion.md)

Static promotion: Tiered discount based on cart total.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Whether this promotion is active. |
| `tiers` | [`CartTotalDiscountTier`](./CartTotalDiscountTier.brief.md)[] | no | `[]` |  | Array of discount tiers. |
| `maxDiscountAmount` | `Double` | no | `null` |  | Static promotion value currently not applied by generated services. |
| `stackableWithDynamic` | `Boolean` | no | `false` |  | Static promotion value currently not applied by generated services. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
