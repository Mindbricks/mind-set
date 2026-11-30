# CartGuestHoldQuota (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartGuestHoldQuota.md](./CartGuestHoldQuota.md) · Ontology: [CartGuestHoldQuota in Part 1](../ontology/CartGuestHoldQuota.md)

Bounds on the reservation holds one guest session may accumulate.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `maxLines` | `Integer` | no | `20` |  | Maximum distinct reserved lines (products) per guest session. |
| `maxUnits` | `Integer` | no | `100` |  | Maximum total reserved units (sum of quantities) per guest session. |

## Constraints

No rule beyond the property types is attributed to this pattern.
