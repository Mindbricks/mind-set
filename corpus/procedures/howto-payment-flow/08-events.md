# How-to: the payment flow, page 8: events and the notification bindings

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP8.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 8. Events and the notification bindings

**Topics are authored BARE.** `PublishEventAction.topic` is project-scoped
on the wire as `<projectCodename>-<topic>` (#3880); a spec that writes the
full wire name must be authored without the codename or it double-prefixes.
Pilot topics (`<service>-service-<event>` style, all bare):
`order-service-cart-checkedout`, `order-service-payment-captured`,
`order-service-order-shipped`, `order-service-order-delivered`,
`order-service-order-cancelled` (two producers: `cancelMyOrder` and the
sold-out tail, distinguished by `cancelReason`), `order-service-order-expired`
(per actually-expired row, condition on the conditional update's result),
`order-service-refund-escalated`. `message` is an MScript object literal in
parentheses — `({ orderId: this.order.id, ... })` — carrying every field
the templates and targets will read (`customerUserId`, `customerEmail`,
`orderNumber`, `totalAmount`, `currency`, `items[]`, `staffUserIds[]`).

**Notification bindings** (`notifications-blueprint.md` is the procedure;
Phase 4, after the BFF): `eventDataSettings.channel` is the SAME bare
declared name (`"order-service-payment-captured"`) — the framework scopes
producer and consumer with one helper; the event-bus chapter
(`openappl/compiler/07-event-bus.md`) gives the wire names. Targets are rooted at the
RECORD (the unwrapped `data`), never `data.`-prefixed:
`{ targetKind: "userId", targetPathInData: "customerUserId" }` for the
buyer, `{ targetKind: "userId", targetPathInData: "staffUserIds", isArray: true }`
for staff alerts (recipients resolved at publish time by the producer —
the admin-recipient canon — never `customerUserId` for a staff mail).
When the payload carries everything, leave `dataViewName` unset. The
pilot bound seven: orderPlaced + newOrderStaffAlert (checkedout),
paymentReceived (captured — the producer publishes it only on the
succeeded-claim branch, so no condition needed), orderShipped,
orderDelivered, orderCancelledRefund / orderCancelledSoldOut (one topic,
`condition` on `this.payload.cancelReason`), refundEscalatedToStaff. No
mail on `order-expired` (spec ruling) — a topic with no listener is fine.
