# CartShipmentConfig (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartShipmentConfig.md](./CartShipmentConfig.md) · Ontology: [CartShipmentConfig in Part 1](../ontology/CartShipmentConfig.md)

Configuration for shipment/delivery charges.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportShipment` | `Boolean` | no | `false` |  | Whether the cart supports shipment charges. |
| `defaultShipmentVatRate` | `Double` | no | `0.18` |  | Declared default shipping VAT rate, schema default 0.18, with the defaultVatRate percent/legacy-fraction unit convention. |

## Constraints

No rule beyond the property types is attributed to this pattern.
