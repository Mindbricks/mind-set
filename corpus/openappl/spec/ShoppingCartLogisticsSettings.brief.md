# ShoppingCartLogisticsSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartLogisticsSettings.md](./ShoppingCartLogisticsSettings.md) · Ontology: [ShoppingCartLogisticsSettings in Part 1](../ontology/ShoppingCartLogisticsSettings.md)

Configuration for shipping logistics.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportLogistics` | `Boolean` | yes |  |  | Whether to track logistics data (weight, dimensions, volume) for shipping calculations. |
| `supportDimensions` | `Boolean` | yes |  |  | Whether to track length, width, height in addition to weight. |
| `supportVolume` | `Boolean` | yes |  |  | Whether to auto-calculate and store volume. |
| `supportDimensionalWeight` | `Boolean` | yes |  |  | Whether to calculate dimensional weight for shipping carriers. |
| `dimFactor` | `Integer` | no |  |  | Nodejs dimensional-weight divisor. |

## Constraints

`REQUIRED_FIELD_MISSING`, `SHOPPING_CART_LOGISTICS_DIM_FACTOR_REQUIRED`, `SHOPPING_CART_LOGISTICS_INVALID_DIM_FACTOR`

Messages and fixes: the full page.
