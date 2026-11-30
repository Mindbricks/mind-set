# How-to: the payment flow, page 6: checkout activation, stage 2

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP6.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 6. Checkout activation — stage 2, the hooks merge

Merge the SAME `checkout` block again with `lifecycleHooks[]` added
(named items under `configuration`; edit the block in place, so the
stage-1 fields stay). The pilot's three, with the argument shapes that
are correct against the `LifecycleHook` ontology:

```json
"lifecycleHooks": [
  { "name": "captureToOrder", "trigger": "afterPaymentCaptured",
    "description": "Claim stock and flip the order to paid through the idempotent internal API.",
    "script": { "js": "await API.applyPaymentCapture({ orderId: resource.orderId, paymentReference: resource.providerIntentId, providerIntentId: resource.providerIntentId })" } },
  { "name": "failedToOrder", "trigger": "afterPaymentFailed",
    "description": "paymentStatus=failed while still placed.",
    "script": { "js": "await API.recordPaymentFailed({ orderId: resource.orderId })" } },
  { "name": "refundedToOrder", "trigger": "afterPaymentRefunded",
    "description": "Converge paymentStatus to refunded when the provider confirms.",
    "script": { "js": "payment ? await API.recordPaymentRefunded({ orderId: payment.orderId, refundReference: resource.providerRefundId }) : null" } }
]
```

Two more triggers close the mirror (#6496; framework notices, fired by the
nodejs and dotnet targets; java maps them but does not fire them yet, #6564): `afterPaymentStarted` runs once when a start (the
`/v1/start<order>payment` route or a `PaymentAction` start / simple)
records a NEW intent on the ticket, before any synchronous capture hook; a
resumed open intent (`pendingIntentReused: true`) does not run it again.
`afterPaymentAmountMismatch` runs once when a capture is refused into
`amount_mismatch`, on every path that writes it, and never again on a replay.
Both deliver a `NormalizedIntent` with `resource.orderId` = the ticket's
order; the mismatch one also carries `resource.metadata.amountMismatch`
(both figures). Write "under review, do not pay again" on the order there,
never paid or failed:

```json
  { "name": "startedToOrder", "trigger": "afterPaymentStarted",
    "script": { "js": "await API.recordPaymentStarted({ orderId: resource.orderId, providerIntentId: resource.providerIntentId })" } },
  { "name": "mismatchToOrder", "trigger": "afterPaymentAmountMismatch",
    "script": { "js": "await API.recordPaymentUnderReview({ orderId: resource.orderId, amountMismatch: resource.metadata?.amountMismatch })" } }
```

A third notice (nodejs target only) is the push signal of a capture the order
no longer expected: `afterPaymentCapturedAfterCancel` runs once per capture
the framework records on a payment the order left behind (an iyzico hosted
form a start retired, a superseded 3-D Secure step) or on the payment a
`canceled` ticket records, from every path that records one (the returns,
the form webhook, a refresh or the review sweeper, the provider webhook, the
retired-form expiry backstop). `resource` is the CAPTURED payment and
`resource.metadata.lateCapture` carries `case` (`capturedAfterCancel`: the
order was not paid and sits in the `captured_after_cancel` review;
`paidTwice`: the order was already paid, refund this one; `pending`: listed
beside an attempt still being decided, a start claim or an attempt the
provider holds for its review; when it is decided the hook runs once
more with `resolves: 'pending'` and the decided case), `origin`, `orderId`, `ticketId`, `paymentId`, `amount`,
`currency`, `capturedAt` and `source`. It moves nothing and refunds nothing:
hand it to an operator, never mark the order paid or refunded from it:

```json
  { "name": "lateCaptureToOps", "trigger": "afterPaymentCapturedAfterCancel",
    "script": { "js": "await API.openPaymentReviewTask({ orderId: resource.orderId, lateCapture: resource.metadata?.lateCapture })" } }
```

The rules the ontology fixes, which specs routinely get wrong:

- **A hook `script` is ONE EXPRESSION.** `script` and `condition` are MScript
  slots and MScript is expression-only: two statements separated by `;` are
  refused at design time with `INVALID_MSCRIPT_SYNTAX` ("multi-statement
  scripts are not supported — an MScript must be a single expression"). The
  three hooks above are each one `await API.<name>({...})` call, and that is
  the shape to aim for. A ternary (`payment ? await API.x(...) : null`) and
  an inline IIFE (`(async () => { … })()`) both validate — but reach for the
  IIFE only to sequence two awaits you cannot avoid. **Anything with real
  logic belongs inside the called internal API, not in the hook**: a capture
  that has to decide between claiming stock, cancelling, and issuing a refund
  (the orphan / sold-out / late-expired capture of section 5) is a workflow
  with conditions, context and a `RefundAction` — none of which exists in a
  hook slot. The hook stays the one-line delegation; `applyPaymentCapture`
  carries the decision.
- **Bare identifiers.** The body is spliced verbatim: `resource`,
  `event`, `payment`, `LIB`, `API` — never `this.resource`. `this.dispute`
  is the one `this.` name (dispute triggers).
- **`resource` is typed PER TRIGGER** and a field outside its interface is
  refused at design time (`LIFECYCLE_HOOK_UNKNOWN_RESOURCE_FIELD`):
  `afterPaymentCaptured` / `afterPaymentFailed` (and `afterPaymentCanceled`,
  `afterPaymentStarted`, `afterPaymentAmountMismatch`,
  `afterPaymentCapturedAfterCancel`) deliver a
  `NormalizedIntent` — `orderId`, `providerIntentId`, `statusLiteral`,
  `amount`, `currency`, `customerId`, `paymentMethodId`, `failureReason`,
  ...; `afterPaymentRefunded` delivers a `NormalizedRefund` —
  `providerRefundId`, `providerIntentId`, `statusLiteral`, `amount`,
  `currency`, `reason`, `failureReason`, `metadata` — and NO `orderId`.
  So the captured/failed hooks take `orderId: resource.orderId`, and the
  refunded hook takes it from the loaded ticket row: `payment.orderId`
  (`payment` = the `sys_<Order>Payment` row; `order` is its deprecated
  alias). A spec's `resource.refundId` or `resource.id` does not exist:
  the normalized resource never has an `id`; provider-side ids are the
  `provider...Id` members, and `payment.id` is the TICKET id, not the
  order id.
- **Guard the row** (`payment ? ... : null`) — it can be null for an event
  this service does not own.
- **`API.<name>` is exact and case-sensitive** and only
  `hasInternalCallController` APIs are members; the called API's own
  hooks may run but cannot make further `API.*` calls (depth one). A
  non-2xx from the called API raises a typed error into the
  `PaymentLifecycleHookFailed` log (#4089) — it never resolves as data.
- **Hook failure does not roll back the state transition** and the event
  still settles; the log is the operator's reconciliation point. Design
  the called API so a replay converges (section 5).
- **Static checks read literal syntax only** — spell `resource.orderId`
  out; a computed member or a spread is NOT CHECKED, not checked-and-clean.
- Warning after the merge on a nodejs project:
  `PAYMENT_LIFECYCLE_HOOK_NOT_LOWERED` x N — informational (lowered lane),
  not a defect.
