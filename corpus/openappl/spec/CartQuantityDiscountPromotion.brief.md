# CartQuantityDiscountPromotion (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartQuantityDiscountPromotion.md](./CartQuantityDiscountPromotion.md) · Ontology: [CartQuantityDiscountPromotion in Part 1](../ontology/CartQuantityDiscountPromotion.md)

Static promotion: Tiered discount based on total item quantity.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Whether this promotion is active. |
| `tiers` | [`CartQuantityDiscountTier`](./CartQuantityDiscountTier.brief.md)[] | no | `[]` |  | Array of quantity discount tiers. |
| `stackableWithDynamic` | `Boolean` | no | `false` |  | Static promotion value currently not applied by generated services. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
