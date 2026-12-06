# How-to: the payment flow, page 4: checkout activation, stage 1

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 4. Checkout activation — stage 1, the base block WITHOUT hooks

When you configure a payment provider, use the page for the brand the design selected.
Pick it from [the payment provider guide](../../openappl/guides/providers/payment.md#vendors).
For the worked example on this card, use the [iyzico page](../../openappl/guides/providers/payment/iyzico.md).

The section is `services/<name>/dataObjects/<order>/objectSettings/checkout`
(`Checkout`: `objectIsAnOrderObject: true` + `configuration: CheckoutConfig`).
Write it into `blueprint.json` at `.../<order>/objectSettings` (payload
`{ "checkout": { ... } }`). The pilot's stage-1 payload, annotated:

```json
{ "checkout": { "objectIsAnOrderObject": true, "configuration": {
  "providerName": "iyzico",                 // EXACT paymentProviders[].name from Phase 1
  "orderName": "order",                     // REQUIRED display name (provider dashboards)
  "orderIdProperty": "id",                  // REQUIRED
  "amountProperty": "totalAmount",          // MAJOR units
  "currencyProperty": "currency",           // (currencyStaticValue is only the LAST fallback)
  "orderOwnerIdProperty": "customerUserId", // the session-injected owner column
  "orderStatusProperty": "providerPaymentState",                 // declarative (#4296)
  "orderStatusUpdateDateProperty": "providerPaymentStateUpdatedAt",
  "description": { "js": "'Atelier Collective siparisi'" },      // static MScript literal
  "mapPaymentResultToOrderStatus": {        // PaymentResultMap: all four REQUIRED, declarative
    "paymentResultStarted":  { "js": "'started'" },
    "paymentResultSuccess":  { "js": "'success'" },
    "paymentResultFailed":   { "js": "'failed'" },
    "paymentResultCanceled": { "js": "'canceled'" } },
  "orderItemRelation": { "hasOrderItemRelation": true, "orderItemObject": "orderItem",
    "orderForeignKey": "id",            // ORDER-side property the items match on
    "orderItemLocalKey": "orderId",     // ITEM-side FK column
    "quantityProperty": "quantity" },
  "onPaymentError": "throwError",       // or continueRoute
  "idempotencyStrategy": "framework"    // UUIDv4 per intent; adapter = provider-native
} } }
```

- **`orderItemRelation` orientation** is the one specs most often invert:
  `orderForeignKey` is a property of the ORDER (`id`); `orderItemLocalKey`
  is the property of the ITEM that stores the relation (`orderId`). The
  type is `StripeOrderItemRelation` — legacy name, provider-neutral.
- **`description` has no documented slot scope beyond a literal** —
  author a static string; a spec's `payment.orderNumber` binding is not
  expressible here.
- **`PaymentResultMap` and `orderStatusProperty` are documentation of
  intent**: the hook you write in section 6 performs the write they
  describe. Bind them anyway (the pattern's docs render from them).
- **`providerName` auto-binds** only when exactly one stripe-typed
  provider exists; otherwise it is required. The name is looked up
  verbatim — `iyzico`, `defaultStripe`, whatever Phase 1 registered.
- `billingModel` (`reseller` / `intermediary`) matters only with
  invoicing / marketplace on the same object; leave it absent otherwise.

**Why hooks come LAST (the two-stage activation).** `RefundAction`
validates against the checkout block on its data object
(`PAYMENT_NOT_CONFIGURED` when the object is not yet an order object),
while `lifecycleHooks` are statically checked for every `API.<name>` they
call (`INTERNAL_API_NOT_FOUND` / `INTERNAL_API_NO_CONTROLLER` when the
internal API does not exist yet). Neither can go first in a single write,
so: (1) merge the block above WITHOUT `lifecycleHooks`; (2) author the
internal hook APIs and every refund-bearing API (sections 5 and 7); (3)
merge `lifecycleHooks` (section 6). Pilot-verified; the validator messages
name the exact fix if you get the order wrong.
