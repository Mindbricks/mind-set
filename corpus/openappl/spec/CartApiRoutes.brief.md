# CartApiRoutes (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartApiRoutes.md](./CartApiRoutes.md) · Ontology: [CartApiRoutes in Part 1](../ontology/CartApiRoutes.md)

Which cart API routes to generate.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `getCart` | `Boolean` | no | `true` |  | GET /{cartObjectName} - Retrieve current cart with items and totals. |
| `addItem` | `Boolean` | no | `true` |  | POST /{cartObjectName}/items - Add an item to the cart by barcode (required); quantity defaults to 1. |
| `updateItem` | `Boolean` | no | `true` |  | PUT /{cartObjectName}/items/:barcode - Update item quantity. |
| `removeItem` | `Boolean` | no | `true` |  | DELETE /{cartObjectName}/items/:barcode - Remove item from cart. |
| `clearCart` | `Boolean` | no | `true` |  | DELETE /{cartObjectName}/items - Clear all items from cart. |
| `applyCoupon` | `Boolean` | no | `true` |  | POST /{cartObjectName}/coupons - Apply a coupon code (body { couponCode }). |
| `removeCoupon` | `Boolean` | no | `true` |  | DELETE /{cartObjectName}/coupons/:code - Remove an applied coupon. |
| `redeemPoints` | `Boolean` | no | `true` |  | POST /{cartObjectName}/redeemPoints - Redeem loyalty points (body { points }). |
| `checkout` | `Boolean` | no | `true` |  | POST /{cartObjectName}/checkout - Begin checkout process. |
| `recalculate` | `Boolean` | no | `true` |  | POST /{cartObjectName}/recalculate - Force recalculation. |

## Constraints

No rule beyond the property types is attributed to this pattern.
