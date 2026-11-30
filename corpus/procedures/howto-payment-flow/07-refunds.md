# How-to: the payment flow, page 7: the refund saga

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP7.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 7. The refund saga and its limits

`RefundAction` (store `refundActions`, on any Business API of the order
object) issues a full refund when `refundAmountProperty` is absent, a
partial one when it is set (the provider must advertise
`supportsRefundsPartial`); it writes the `sys_<Order>Refund` row and
advances the ticket. Its fields: `providerName` (optional — falls back to
the object's checkout block), `paymentIntentIdProperty` (REQUIRED,
PropRefer resolved against the request context), `refundAmountProperty`,
`reasonProperty`. Plus the base-action fields the pilot used:
`condition`, `contextPropertyName`, `onActionError`, `description`.

Where the pilot placed refunds, and how the PropRefer path is spelled in
each context:

| API | Placement | `paymentIntentIdProperty` |
|---|---|---|
| `cancelMyOrder` (`update`, `POST /my-orders/:orderId/cancel`, `ownershipCheck: true`) | `afterCheckInstance: [guardPaidUnshipped]` (`status === 'paid' && paymentStatus === 'succeeded'`, 422, static message), data clause `status: 'cancelled'`, `cancelReason: 'customer_request'`, `paymentStatus: 'refund_pending'`; `afterMainUpdateOperation: [refundFull, loadLines, releaseStock, emitCancelled]` | `order.paymentReference` (the loaded row) |
| `applyPaymentCapture` sold-out / late-expired tails | conditional, `afterMainUpdateOperation` | `providerIntentId` (a request parameter) |
| `sweepPendingRefunds` (`list`, cron `*/5 * * * *`, `fullWhereClause: { paymentStatus: 'refund_pending', refundEscalated: false }`, page 50) | a `loopActions` entry (`loopItemName: pendingOrder`) running `retryRefund` (`onActionError: completeApi`), an `updateCrudActions` bump (`dataClause` items are `{ dataProperty, dataValue }`, `whereClause: { id: pendingOrder.id }`), then at attempt N `markEscalated` + `emitEscalated` | `pendingOrder.paymentReference` (the loop item) |

Limits you design around (all pilot-verified):

- **No idempotency-key field on `RefundAction`.** A spec's
  `refund:<orderId>:cancel` key is not expressible; idempotency rests on
  the ticket state machine, `idempotencyStrategy`, and the provider (an
  already-refunded intent answers success). Keep explicit keys only where
  they ARE a contract — the catalog's `claim:<orderId>` / `release:<orderId>`.
- **The refund is issued AFTER the row is cancelled** (post-main), so the
  order reads `refund_pending` until `afterPaymentRefunded` converges it
  to `refunded` (section 6) — the sweep exists for the gap. Never
  re-release stock from the sweep.
- **`PARAM_UNUSED` is blind to PropRefer reads**: a parameter consumed
  only through `paymentIntentIdProperty` is reported unused; a real read
  in the action's `condition` (`!!this.providerIntentId`) silences the
  false positive.
- **`ValidationAction.description` is REQUIRED** and its `errorMessage`
  is static; `errorStatus` is a string (`"422"`) drawn from a CLOSED
  nine-value set — `"400"` | `"401"` | `"403"` | `"404"` | `"409"` |
  `"422"` | `"429"` | `"500"` | `"503"`. The one a payment flow reaches
  for and does NOT get: `"402"` (payment required). Map a checkout-start /
  payment-precondition failure to `"422"`; a membership or provider
  outage that clears on its own is `"503"` (answered as
  `SERVICE_UNAVAILABLE`, the authored message kept) and a rate or quota
  refusal is `"429"` (`TOO_MANY_REQUESTS`). Callers RETRY both, so never
  use either for a permanent refusal; do not spend a dry-run rediscovering
  this.
- The pattern also mounts `POST /v1/<order>refundpayment/:orderId`
  (session + owner gated) — the raw ticket refund. Your business rule
  (cancellable only while paid and unshipped, stock release, the event)
  lives in YOUR API with the `RefundAction`; do not point the frontend at
  the raw route when a business rule exists.
