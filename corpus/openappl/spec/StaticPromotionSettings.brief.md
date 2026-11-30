# StaticPromotionSettings (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [StaticPromotionSettings.md](./StaticPromotionSettings.md) · Ontology: [StaticPromotionSettings in Part 1](../ontology/StaticPromotionSettings.md)

Simple cart-level promotion tiers (free-shipping threshold, cart total and quantity discounts, membership discounts, a loyalty points multiplier).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `freeShippingThreshold` | [`FreeShippingPromotion`](./FreeShippingPromotion.brief.md) | no |  |  | Free shipping when cart total exceeds a threshold. |
| `cartTotalDiscount` | [`CartTotalDiscountPromotion`](./CartTotalDiscountPromotion.brief.md) | no |  |  | Tiered percentage or fixed discount based on cart total. |
| `cartQuantityDiscount` | [`CartQuantityDiscountPromotion`](./CartQuantityDiscountPromotion.brief.md) | no |  |  | Tiered discount based on total item quantity. |
| `membershipDiscounts` | [`MembershipDiscountPromotion`](./MembershipDiscountPromotion.brief.md) | no |  |  | Discounts based on customer membership level. |
| `loyaltyPointsMultiplier` | [`LoyaltyPointsMultiplierPromotion`](./LoyaltyPointsMultiplierPromotion.brief.md) | no |  |  | Points multiplier based on membership level. |

## Constraints

No rule beyond the property types is attributed to this pattern.
