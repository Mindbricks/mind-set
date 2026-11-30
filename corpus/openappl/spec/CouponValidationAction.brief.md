# CouponValidationAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CouponValidationAction.md](./CouponValidationAction.md) · Ontology: [CouponValidationAction in Part 1](../ontology/CouponValidationAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Validates a coupon code for eligibility against the active cart and optionally calculates the discount amount.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `checkUsageLimits` | `Boolean` | no | `true` |  | How this validation treats a usageLimit rule of the coupon's campaign: true enforces it against the campaign's usageCount (even when |
| `checkExpiration` | `Boolean` | no | `true` |  | Has no effect: the campaign's dateRange rule, which is what expires a coupon, is always evaluated. |
| `calculateDiscount` | `Boolean` | no | `true` |  | If true, calculate and include the discount amount in the result. |

## Constraints

`COUPON_ACTION_ON_NON_COUPON_OBJECT`, `COUPON_ACTION_WITHOUT_CART_OPTIN`, `COUPON_ACTION_WITHOUT_PROMOTION_ENGINE`

Messages and fixes: the full page.

Example, migration and notes: the full page.
