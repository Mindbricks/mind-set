# ShoppingCartPromotionSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartPromotionSettings.md](./ShoppingCartPromotionSettings.md) · Ontology: [ShoppingCartPromotionSettings in Part 1](../ontology/ShoppingCartPromotionSettings.md)

Promotion engine configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportPromotions` | `Boolean` | no | `false` |  | Whether to enable promotion functionality. |
| `conflictResolution` | `ConflictResolutionMode` | no | `"bestForCustomer"` | `bestForCustomer`, `applyAll`, `priorityOrder`, `exclusive` | Declared policy for competing promotions, schema default bestForCustomer. |
| `maxPromotionsPerCart` | `Integer` | no | `null` |  | Nodejs positive maximum number of distinct campaign IDs selected for rewards across coupon and automatic campaigns, active only when dynamic promotions |
| `staticPromotions` | [`StaticPromotionSettings`](./StaticPromotionSettings.brief.md) | no |  |  | Static promotion tiers. |
| `dynamicPromotions` | [`DynamicPromotionSettings`](./DynamicPromotionSettings.brief.md) | no |  |  | Complex promotions loaded from the generated {cart}Campaign store (one DataObject; coupons are its couponCode column). |

## Constraints

`INVALID_ENUM_VALUE`, `SHOPPING_CART_COUPONS_REQUIRE_DYNAMIC_PROMOTIONS`, `SHOPPING_CART_INVALID_MAX_PROMOTIONS`

Messages and fixes: the full page.
