# How-to: the payment flow, page 2: the order object

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 2. The order object — columns the flow needs

Design the domain order as the spec says, then make sure these roles are
covered (pilot names in parentheses; yours may differ, the BINDINGS in
section 4 name them):

- **Money in MAJOR units** (`totalAmount: Double`, `currency: String`).
  Platform money convention (#4085): `250.00`, never `25000` — a bound
  column in minor units charges 100x. The pattern converts to each
  provider's wire encoding itself.
- **Owner** (`customerUserId: ID`) with
  `sessionSettings: { sessionParam: "userId", isOwnerField: true }` — it is
  session-injected on create and it is what `ownershipCheck: true` and the
  payment routes' `403 NOT_OWNER` gate read. Bind it as
  `orderOwnerIdProperty`.
- **Three status columns with three owners** — keep them apart:
  - `status` (Enum: `placed | paid | shipped | delivered | cancelled |
    expired`) — the BUSINESS lifecycle, written only by your APIs;
  - `paymentStatus` (Enum: `unpaid | succeeded | failed | refund_pending |
    refunded`) — the business money state, written by your hook APIs and
    refund APIs;
  - `providerPaymentState` (Enum: `none | started | success | failed |
    canceled`) + `providerPaymentStateUpdatedAt` — the columns you bind as
    `orderStatusProperty` / `orderStatusUpdateDateProperty`. They are
    DECLARATIVE (#4296): the generated payment layer never writes them;
    the ticket (`sys_<Order>Payment.statusLiteral`) carries the provider
    state, and your hook writes whatever the order should show.
- **Provider reference** (`paymentReference: String`, optional) — the
  provider intent id your captured-hook stores so a later refund can
  address it (`RefundAction.paymentIntentIdProperty` reads it). Never card
  data (#4474).
- **Timestamps per transition** (`placedAt`, `paidAt`, `shippedAt`,
  `deliveredAt`, `cancelledAt`, `expiredAt`) and an `expiresAt` for the
  unpaid-order sweep; refund bookkeeping when the spec has a retry policy
  (`refundRetryCount`, `refundEscalated`, `lastRefundRetryAt`).
- **`orderItem`**: `orderId` (relation to `order`, `onDeleteAction:
  doDelete`, indexed), the product reference (a REMOTE ref when the
  catalog lives in another service — `onDeleteAction: doNothing`, the
  commercial line outlives a product archive), the captured `productName`
  / `unitPrice` / `quantity` / `lineTotal` (frozen at checkout — later
  catalog edits must not rewrite history), and a composite index
  `[orderId, productId]` with `onDuplicate: throwError`.

`useSoftDelete: true`, `dataObjectAccess: accessPrivate` and no delete
APIs are the normal choices for an order.
