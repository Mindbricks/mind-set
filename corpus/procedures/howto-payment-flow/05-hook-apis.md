# How-to: the payment flow, page 5: the lifecycle-hook APIs

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 5. The lifecycle-hook APIs — internal, fully parametric, idempotent

**Nodejs and rust internal-call sessions:** `await API.<name>(params)` keeps a
null session. A BusinessApi action (and, on nodejs, a hook) that has a caller
session and wants the caller's tenant explicitly uses
`await API.<name>(params, { session: this.session })`; ledger internal APIs
on a tenant-scoped owner object need it too. There is no inheritance through
AsyncLocalStorage or the running manager. Supplying the session preserves
the trusted system role/ownership bypass; the wrapper must enforce access.
Other language targets retain the sessionless signature. The provider
webhook hooks described below have no caller session.

A hook runs from a provider webhook (or the mock / simulate-capture
paths): there is no request, session or user. So every hook delegates to
a same-service Business API that is:

- `controllers.internalCallSettings.hasInternalCallController: true` and
  `controllers.restSettings.hasRestController: false` — a member of the
  in-process `API` namespace and nothing else (the derived surface lists it
  with no method/route); `apiOptions.blockMcp: true` keeps it off
  the MCP tool surface too;
- `authOptions: { loginRequired: false, ownershipCheck: false }` — internal
  calls run `asSystem`; session-injected values, ownership checks and
  role gates on such an API are meaningless and flagged (an `ownershipCheck`
  is refused as `INTERNAL_API_OWNERSHIP_UNENFORCEABLE`, even by a build with
  `skipValidation: true`: the system call would reach any row);
- **fully parametric**: every input is an explicit `requestParameters[]`
  entry (`httpLocation: "body"` is fine — no transport is involved) and
  the selector is `whereClause.fullWhereClause: { "js": "{ id: this.orderId }" }`;
- `apiOptions.onNotFound: "throw404"` — `complete` is refused on an
  internal-call-only API (`API_ONNOTFOUND_TRANSPORT_UNSUPPORTED`); a
  vanished order then lands in the `PaymentLifecycleHookFailed` log, which
  is the right place;
- **idempotent under at-least-once delivery**: the dispatcher can replay
  an event (lease expiry, retries, the replay worker), so every data
  clause must re-apply cleanly — decide the transition from the CURRENT
  row (`this.<order>.status === 'placed' ? ... : this.<order>.status`)
  rather than assuming it;
- a parameter carried only for traceability (a refund id you do not
  store) is `contractOnly: true` — otherwise an `update` with an empty
  `dataClauseItems` is refused (`UPDATE_WRITES_NOTHING`) and a data clause
  onto an `allowUpdate: false` column is refused too (the fw #4444 idiom).

The three the pilot wrote (`crudType: update` on `order`):

| API | Params | What it writes |
|---|---|---|
| `applyPaymentCapture` | `orderId`, `paymentReference`, `providerIntentId` | claims stock at the catalog (interservice, `idempotencyKey: 'claim:' + orderId`), then `status: paid`, `paymentStatus: succeeded`, `paidAt`, `paymentReference` — or, on a refused claim, `status: cancelled`, `cancelReason: sold_out`, `paymentStatus: refund_pending` + a full `RefundAction`; a capture that lands on an already-expired order is refunded in full and stays `expired` |
| `recordPaymentFailed` | `orderId` | `paymentStatus: this.order.status === 'placed' ? 'failed' : this.order.paymentStatus` — the customer may retry until expiry; a late failed webhook on any other state no-ops |
| `recordPaymentRefunded` | `orderId`, `refundReference` (`contractOnly`) | `paymentStatus: 'refunded'` — converges the money state when the provider confirms; never touches `status`, never restores stock |

Two authoring traps inside `applyPaymentCapture`, both caught by the
validator with an exact message: (a) a post-update action that reads
`this.<order>.<field>` sees the PRE-update alias
(`STALE_ALIAS_READ_AFTER_MAIN_UPDATE`) — snapshot the condition you need
into context at `afterFetchInstance` (`AddToContextAction`
`lateExpiredCapture`) and read the written row through `this.result`;
(b) an interservice call that must be skipped on replay carries a
`condition` (`this.captureApplies`) and a default context so the data
clause still resolves (`this.claim || { claimed: true, alreadyProcessed: true }`).
Workflow: `afterCheckParameters: [loadLines]` (a `LIB` read of the order
lines), `afterFetchInstance: [setCaptureApplies, setLateExpired,
claimStock, setClaimDefault]`, `afterMainUpdateOperation: [refundSoldOut,
refundLateExpired, emitPaid, emitSoldOutCancel]`.
