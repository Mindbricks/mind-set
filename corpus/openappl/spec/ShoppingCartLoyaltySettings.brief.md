# ShoppingCartLoyaltySettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartLoyaltySettings.md](./ShoppingCartLoyaltySettings.md) · Ontology: [ShoppingCartLoyaltySettings in Part 1](../ontology/ShoppingCartLoyaltySettings.md)

Loyalty program configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportLoyalty` | `Boolean` | no | `false` |  | Whether to enable loyalty points functionality. |
| `supportPointsRedemption` | `Boolean` | no | `false` |  | Whether customers can redeem points for discounts. |
| `pointsToMoneyRate` | `Double` | no | `100` |  | How many points equal 1 currency unit (e.g., 100 points = $1). |
| `pointsAllocationMode` | `PointsAllocationMode` | no | `"proportional"` | `proportional`, `lastItem`, `highestPrice`, `firstMatch` | Declared allocation policy for cart-level bonus loyalty points. |

## Constraints

`INVALID_ENUM_VALUE`, `SHOPPING_CART_LOYALTY_INVALID_RATE`

Messages and fixes: the full page.
