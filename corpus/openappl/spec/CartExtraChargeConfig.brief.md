# CartExtraChargeConfig (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartExtraChargeConfig.md](./CartExtraChargeConfig.md) · Ontology: [CartExtraChargeConfig in Part 1](../ontology/CartExtraChargeConfig.md)

Configuration for additional charges like handling, packaging, insurance, etc.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportExtraCharges` | `Boolean` | no | `false` |  | Whether the cart supports extra charges beyond shipment. |
| `storeBreakdown` | `Boolean` | no | `false` |  | Declared request to store individual extra charges as a JSON array. |

## Constraints

No rule beyond the property types is attributed to this pattern.
