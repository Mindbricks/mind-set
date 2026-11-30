# MembershipDiscountLevel (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [MembershipDiscountLevel.md](./MembershipDiscountLevel.md) · Ontology: [MembershipDiscountLevel in Part 1](../ontology/MembershipDiscountLevel.md)

Discount configuration for a specific membership level.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `membershipLevel` | `String` | no | `"silver"` |  | The membership level name (e.g., silver, gold, platinum). |
| `discountPercent` | `Double` | no | `5` |  | Static promotion value currently not applied by generated services. |
| `customerMessage` | `String` | no | `"Silver member: 5% off"` |  | Static promotion value currently not applied by generated services. |

## Constraints

No rule beyond the property types is attributed to this pattern.
