# How-to: the payment flow, page 3: the cart

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 3. The cart — `shoppingCartConfig` and the Redis-first idiom

The chapter lives at `services/<name>/shoppingCartConfig`
(an edit of `blueprint.json` at that path). The pilot's knobs, all from the spec:

```json
{
  "basicSettings": { "useShoppingCartFeature": true, "cartObjectName": "cart",
                     "currency": "TRY", "supportGuestCart": false,
                     "supportNotes": false, "supportMetadata": false },
  "pricingSettings": { "defaultVatRate": 0, "catalogPricesIncludeVat": true,
                       "roundingStrategy": "perLine", "roundingPrecision": 2,
                       "discountSettings": { "supportType": "none" },
                       "shipmentSettings": { "supportShipment": false },
                       "extraChargeSettings": { "supportExtraCharges": false } },
  "productCatalogSettings": { "useProductCatalog": false },
  "redisSettings": { "enabled": true, "keyPrefix": "atelier-cart",
                     "cartTtlSeconds": 604800, "itemsTtlSeconds": 604800,
                     "persistStrategy": "onEveryChange",
                     "useHashForCart": true, "useListForItems": true },
  "apiSettings": { "routePrefix": "/cart", "rateLimiting": true, "maxRequestsPerMinute": 60,
                   "enabledRoutes": { "getCart": true, "addItem": false, "updateItem": true,
                                      "removeItem": true, "clearCart": true, "recalculate": true,
                                      "checkout": false, "applyCoupon": false,
                                      "removeCoupon": false, "redeemPoints": false } },
  "checkoutSettings": { "orderCreationMode": "none", "publishCheckoutEvent": false }
}
```

Decisions behind it:

- **Guest carts.** `basicSettings.supportGuestCart` is THE gate that
  decides whether the cart router accepts an anonymous caller
  (`apiSettings.authenticationRequired` is retired and reads nothing). A
  guest is its `X-Session-Id`; login is rotation, not adoption (#4206).
- **Where the catalog lives decides `useProductCatalog` and which routes
  you disable.** A catalog in the SAME service: bind it
  (`productCatalogSettings`) and keep the generated `addItem` — the cart
  prices from the catalog itself. A catalog in ANOTHER service (pilot):
  no binding, disable `addItem` and `checkout`, and author bridge APIs
  that price server-side through an `interserviceCallAction` to the
  catalog (never from client input).
- **`orderCreationMode`.** `local` lets the generated checkout route
  create the order (declare on the order every column `autoMapProperties`
  copies — `ownerId`, `currency`, `subtotal`, `total`, ... — undeclared
  ones are dropped; `orderDataClause` for the rest; `initialOrderStatus`).
  `none` (pilot) when the order needs cross-service pricing/validation
  before it exists: your own `create` API on the order does the work and
  a `cartCheckoutActions` entry with `stage: "finalize"`,
  `clearCartAfterCheckout: true` settles the basket after the main
  create. The validator then warns `CART_ACTION_ON_NON_CART_OBJECT` —
  deliberate, judge it and move on.

**The Redis-first rule.** Redis is the AUTHORITATIVE live cart; the
`cart` / `cartItem` DB rows are a best-effort MIRROR (ontology
`ShoppingCartRedisSettings`). Consequences for the blueprint:

1. **Read and mutate the cart through the generated cart MANAGER, never
   through `dbLayer`.** A dbLayer write touches the mirror only and is
   invisible to `GET /cart`; a `FetchObjectAction` on `cart` reads a
   store the routes never consult. The manager is the class
   `<ServiceNameCap>ShoppingCart` exported from
   `apiLayer/shopping-cart/<ServiceNameCap>ShoppingCart` (verified in the
   nodejs templates; pilot: `OrderShoppingCart`), constructed with
   `(overrides = {}, session)` where the session is `{ userId }` for a
   member cart or `{ sessionId }` for a guest one. Library functions wrap
   it:

   ```js
   // library/functions/listCartLines
   module.exports = async function listCartLines(userId) {
     const { OrderShoppingCart } = require('apiLayer/shopping-cart/OrderShoppingCart');
     const manager = new OrderShoppingCart({}, { userId });
     const cart = await manager.getCart();
     const items = cart && Array.isArray(cart.items) ? cart.items : [];
     return items.map((i) => ({ productId: i.productId ?? i.barcode, productName: i.productName ?? null,
       unitPrice: Number(i.unitPrice), quantity: Number(i.quantity),
       lineTotal: Math.round(Number(i.unitPrice) * Number(i.quantity) * 100) / 100 }));
   };
   // library/functions/upsertCartItem — line = { userId, productId, name, unitPrice, quantity }
   //   from the CATALOG answer, never client input
   const existing = items.find((i) => String(i.barcode) === String(line.productId));
   if (existing) return await manager.updateItem(String(existing.barcode),
     { quantity: Number(existing.quantity) + Number(line.quantity), unitPrice: Number(line.unitPrice) });
   return await manager.addItem({ barcode: String(line.productId), productId: line.productId,
     productName: line.name, unitPrice: Number(line.unitPrice), quantity: Number(line.quantity), vatRate: 0 });
   ```

   The manager auto-creates the cart on first add — no `findMyCart` /
   `createMyCart` APIs.
2. **A bridge "add item" API is `crudType: list` on `cart` with
   `forcePOSTMethod: true`**, not `update`: an update's main operation
   would 404 on a missing mirror row for a live Redis cart; a list is
   row-count-safe and the work is the action chain (catalog fetch ->
   guard -> `LIB.upsertCartItem` with `writeToResponse: true`).
   `dataObjectName: "cart"` is accepted for a pattern-generated object.
3. **The Cart auto-object keys its owner as `ownerId`** (members) /
   `sessionId` (guests) — NOT `userId`. `fullWhereClause` field names are
   not validated against columns: the pilot's every cart API 500'd
   (`column "userId" does not exist`) until the clause became
   `{ ownerId: this.session.userId }`. Confirm names in the pattern page
   (`openappl/spec/<Pattern>.md`) of any pattern-generated object.

**The checkout API in `none` mode** (pilot `checkoutCart`, `crudType:
create` on `order`, `POST /checkout`, `loginRequired: true`), in workflow
order at `afterCheckBasicAuth`: `LIB.listCartLines(this.session.userId)`
-> guard non-empty -> `FetchObjectAction` on the auth `user` for the
delivery snapshot -> guard delivery fields -> interservice
`getProductsForCheckout(productIds[])` -> compute `unavailableProductIds`
(`AddToContextAction`) -> guard empty -> price lines and total from the
CATALOG answer (not the stale cart) -> resolve staff recipients. Then
`dataClauseItems` write the order (`status: 'placed'`, `paymentStatus:
'unpaid'`, `providerPaymentState: 'none'`, `totalAmount: this.pricedTotal`,
`placedAt`, `expiresAt`, `checkoutId: crypto.randomUUID()`, the delivery
snapshot), and `afterMainCreateOperation` runs `createBulkCrudActions`
for the lines, the cart `finalize`, the event payload and the
`publishEventAction`. Every NOT-NULL order column is covered by a data
clause or an activation block — there is no third path.

Two limits met here, both platform-level: a `ValidationAction` message is
a STATIC string — a typed sold-out error cannot carry the computed
`unavailableProductIds[]` (compute it for the log, state the rule in the
message; fw #4446 tracks computed payloads); and the shape of a
cross-service list answer varies (`{ data: [...] }` vs a bare array) —
unwrap shape-tolerantly: `(this.answer.data ?? this.answer) || []`. If
the spec wants counts (open orders per customer, pending refunds) reach
for `FetchStatsAction` and normalize its result through an
`AddToContextAction` before any comparison — its result shape is
undocumented.
