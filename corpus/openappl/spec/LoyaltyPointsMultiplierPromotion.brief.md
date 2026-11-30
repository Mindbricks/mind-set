# LoyaltyPointsMultiplierPromotion (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [LoyaltyPointsMultiplierPromotion.md](./LoyaltyPointsMultiplierPromotion.md) · Ontology: [LoyaltyPointsMultiplierPromotion in Part 1](../ontology/LoyaltyPointsMultiplierPromotion.md)

Static promotion: Points multiplier based on membership level.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Whether this promotion is active. |
| `membershipProperty` | `String` | no | `"membershipLevel"` |  | Static promotion value currently not applied by generated services. |
| `defaultMultiplier` | `Double` | no | `1` |  | Static promotion value currently not applied by generated services. |
| `levels` | [`PointsMultiplierLevel`](./PointsMultiplierLevel.brief.md)[] | no | `[]` |  | Array of membership levels and their point multipliers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
