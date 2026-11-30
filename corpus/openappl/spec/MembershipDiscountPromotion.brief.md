# MembershipDiscountPromotion (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [MembershipDiscountPromotion.md](./MembershipDiscountPromotion.md) · Ontology: [MembershipDiscountPromotion in Part 1](../ontology/MembershipDiscountPromotion.md)

Static promotion: Discount based on customer membership level.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Whether this promotion is active. |
| `membershipProperty` | `String` | no | `"membershipLevel"` |  | Static promotion value currently not applied by generated services. |
| `levels` | [`MembershipDiscountLevel`](./MembershipDiscountLevel.brief.md)[] | no |  |  | Array of membership levels and their discount percentages. |
| `stackableWithDynamic` | `Boolean` | no | `false` |  | Static promotion value currently not applied by generated services. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
