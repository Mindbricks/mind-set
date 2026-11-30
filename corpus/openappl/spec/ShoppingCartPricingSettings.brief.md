# ShoppingCartPricingSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartPricingSettings.md](./ShoppingCartPricingSettings.md) · Ontology: [ShoppingCartPricingSettings in Part 1](../ontology/ShoppingCartPricingSettings.md)

Price calculation settings.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `catalogPricesIncludeVat` | `Boolean` | no | `false` |  | Whether product prices include VAT. |
| `defaultVatRate` | `Double` | no | `0.18` |  | Default VAT rate when an item doesn't specify its own. |
| `roundingStrategy` | `RoundingStrategy` | no | `"perLine"` | `perLine`, `perItem`, `atTotal` | When to round monetary values: perLine (recommended), perItem, or atTotal. |
| `roundingPrecision` | `Integer` | no | `2` |  | Decimal places for rounding (typically 2). |
| `discountSettings` | [`CartDiscountConfig`](./CartDiscountConfig.brief.md) | yes |  |  | Declared discount-policy configuration. |
| `shipmentSettings` | [`CartShipmentConfig`](./CartShipmentConfig.brief.md) | no |  |  | Shipment charge configuration. |
| `extraChargeSettings` | [`CartExtraChargeConfig`](./CartExtraChargeConfig.brief.md) | no |  |  | Extra charges configuration (handling, packaging, etc.). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `SHOPPING_CART_PRICING_INVALID_ROUNDING_PRECISION`, `SHOPPING_CART_PRICING_INVALID_VAT_RATE`

Messages and fixes: the full page.
