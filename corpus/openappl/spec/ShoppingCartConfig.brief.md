# ShoppingCartConfig (brief)

**Level:** `chapter` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartConfig.md](./ShoppingCartConfig.md) · Ontology: [ShoppingCartConfig in Part 1](../ontology/ShoppingCartConfig.md)

Shopping cart configuration chapter.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basicSettings` | [`ShoppingCartBasicSettings`](./ShoppingCartBasicSettings.brief.md) | yes |  |  | Core cart settings including activation, naming, currency, and guest cart support. |
| `pricingSettings` | [`ShoppingCartPricingSettings`](./ShoppingCartPricingSettings.brief.md) | no |  |  | Price calculation settings including VAT handling, rounding, discounts, shipment, and extra charges. |
| `itemSettings` | [`ShoppingCartItemSettings`](./ShoppingCartItemSettings.brief.md) | no |  |  | Cart item configuration including what item properties to generate. |
| `productCatalogSettings` | [`ShoppingCartProductCatalogSettings`](./ShoppingCartProductCatalogSettings.brief.md) | no |  |  | Optional product catalog integration for automatic item population when adding products. |
| `reservationSettings` | [`ShoppingCartReservationSettings`](./ShoppingCartReservationSettings.brief.md) | no |  |  | Opt-in TTL stock reservation. |
| `logisticsSettings` | [`ShoppingCartLogisticsSettings`](./ShoppingCartLogisticsSettings.brief.md) | no |  |  | Shipping logistics settings for weight, dimensions, and volume tracking. |
| `loyaltySettings` | [`ShoppingCartLoyaltySettings`](./ShoppingCartLoyaltySettings.brief.md) | no |  |  | Loyalty program settings for points earning and redemption. |
| `promotionSettings` | [`ShoppingCartPromotionSettings`](./ShoppingCartPromotionSettings.brief.md) | no |  |  | Promotion engine configuration including static and dynamic promotions. |
| `redisSettings` | [`ShoppingCartRedisSettings`](./ShoppingCartRedisSettings.brief.md) | no |  |  | Redis caching configuration for hyper-scalable cart management. |
| `apiSettings` | [`ShoppingCartApiSettings`](./ShoppingCartApiSettings.brief.md) | no |  |  | Generated API routes configuration. |
| `checkoutSettings` | [`ShoppingCartCheckoutSettings`](./ShoppingCartCheckoutSettings.brief.md) | no |  |  | Checkout settings for cart-to-order conversion. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
