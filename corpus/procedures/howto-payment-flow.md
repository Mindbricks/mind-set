# How-to: the payment flow - cart, checkout, capture, refund

Harness-agnostic. The first pattern how-to of the family the patterns
catalog announces: the catalog says WHICH pattern (`checkout`,
`shoppingCartConfig`), `blueprint-authoring.md` says how to write any
service; this document says how a complete one-time-payment flow is
ASSEMBLED and VERIFIED, in the order that validates in one pass. Every
claim below was checked against the pattern ontology
(`CheckoutConfig`, `Checkout`, `PaymentResultMap`, `StripeOrderItemRelation`,
`LifecycleHook`, `ApiInternalCallSettings`, `RefundAction`, `PaymentAction`,
`PublishEventAction`, `ValidationAction`, `ShoppingCartConfig` and its
sections, `CartCheckoutAction`) and against the worked example: the pilot
project's `order` service (AtelierCollective, #4405), authored by a harness
lane, compiled, and exercised on a running system. Where the ontology and an
older cookbook page disagree, the ontology wins, and the pattern pages
(`openappl/spec/<Pattern>.md`) outrank this document.

---

**This file is the card**: the steps and every rule as an id (`HP<page>.<k>`) and one line; the
full text is a page of its own in `howto-payment-flow/`. Read the card once; open a page when a
step or a rule needs its detail, once per run, never all up front.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-author-vs-emit.md`](howto-payment-flow/01-author-vs-emit.md) | task, prerequisites, the inventory |
| 2 | [`02-order-object.md`](howto-payment-flow/02-order-object.md) | the order and its items |
| 3 | [`03-cart.md`](howto-payment-flow/03-cart.md) | `shoppingCartConfig`, cart APIs |
| 4 | [`04-checkout-stage1.md`](howto-payment-flow/04-checkout-stage1.md) | the checkout block |
| 5 | [`05-hook-apis.md`](howto-payment-flow/05-hook-apis.md) | a hook-target API |
| 6 | [`06-hooks-merge.md`](howto-payment-flow/06-hooks-merge.md) | `lifecycleHooks` |
| 7 | [`07-refunds.md`](howto-payment-flow/07-refunds.md) | a `RefundAction` |
| 8 | [`08-events.md`](howto-payment-flow/08-events.md) | events, notification bindings |
| 9 | [`09-validate-verify-report.md`](howto-payment-flow/09-validate-verify-report.md) | validation, the ladder, the report |

## The steps

1. **Inventory first** (§1): what you author, what the pattern emits.
2. **The order and its items** (§2), then **the cart** (§3).
3. **Stage 1**: the checkout block WITHOUT hooks (§4).
4. **The hook-target APIs** (§5) and every refund-bearing API (§7).
5. **Stage 2**: merge `lifecycleHooks` (§6); then events and notification bindings (§8).
6. **Validate** (§9), and report.

## Rules (id and one line; the page holds the full text)

### 1. Author vs emit: [`01-author-vs-emit.md`](howto-payment-flow/01-author-vs-emit.md)

- **HP1.1 Task shape.** ONE service: the order, two patterns, the lifecycle wired back.
- **HP1.2 Prerequisites.** A payment provider referenced by its `name`.
- **HP1.3 Derive the inventory before writing anything**; never hand-add what the pattern emits.
- **HP1.4 iyzico subscriptions** answer `pending_provider` with a form; grant nothing until confirmed.
- **HP1.5 DO-NOT-HAND-ADD list**: no `sys_*` twin, webhook, card field, refund function, ledger.
- **HP1.6 Stripe facts**: no complete API; card saving is an opt-in; no off-session charging.

### 2. The order object: [`02-order-object.md`](howto-payment-flow/02-order-object.md)

- **HP2.1 Money in MAJOR units**; never minor units.
- **HP2.2 Owner** is session-injected with `isOwnerField: true`, bound as `orderOwnerIdProperty`.
- **HP2.3 Three status columns with three owners**: business, money and the declarative provider state.
- **HP2.4 Provider reference** for the refund; never card data.
- **HP2.5 `orderItem`** relation `doDelete`, frozen prices, a composite unique index.

### 3. The cart: [`03-cart.md`](howto-payment-flow/03-cart.md)

- **HP3.1 Guest carts** are gated by `supportGuestCart` only.
- **HP3.2 Where the catalog lives decides `useProductCatalog` and which routes you disable.**
- **HP3.3 `orderCreationMode`**: `local` lets the route create the order; `none` uses your own create.
- **HP3.4 The Redis-first rule**: Redis is the live cart; go through the cart MANAGER, never `dbLayer`.
- **HP3.5 A bridge "add item" API is `crudType: list` on `cart` with `forcePOSTMethod: true`.**
- **HP3.6 The Cart auto-object keys its owner as `ownerId`**, not `userId`.
- **HP3.7 The checkout API in `none` mode** prices from the catalog answer; every NOT-NULL column covered.

### 4. Checkout stage 1: [`04-checkout-stage1.md`](howto-payment-flow/04-checkout-stage1.md)

- **HP4.1 `orderItemRelation` orientation**: `orderForeignKey` on the ORDER, `orderItemLocalKey` on the ITEM.
- **HP4.2 `description` has no documented slot scope beyond a literal.**
- **HP4.3 `PaymentResultMap` and `orderStatusProperty` are documentation of intent**; bind them anyway.
- **HP4.4 `providerName` auto-binds** only with exactly one stripe-typed provider.
- **HP4.5 Why hooks come LAST (the two-stage activation)**: block, then APIs, then hooks.

### 5. Hook-target APIs: [`05-hook-apis.md`](howto-payment-flow/05-hook-apis.md)

- **HP5.1 Nodejs and rust internal-call sessions**: pass `{ session: this.session }` for the caller's tenant.
- **HP5.2 Internal only**: `hasInternalCallController: true`, no REST, no login or ownership check.
- **HP5.3 fully parametric**: every input an explicit parameter; `onNotFound: "throw404"`.
- **HP5.4 idempotent under at-least-once delivery**: decide from the CURRENT row.
- **HP5.5 `contractOnly: true`** for a traceability-only parameter.
- **HP5.6 Two authoring traps inside `applyPaymentCapture`**: the stale alias, the skipped call's default.

### 6. Checkout stage 2: [`06-hooks-merge.md`](howto-payment-flow/06-hooks-merge.md)

- **HP6.1 Merge the SAME `checkout` block again with `lifecycleHooks[]` added.**
- **HP6.2 Two more triggers close the mirror**: started, amount mismatch ("under review").
- **HP6.3 `afterPaymentCapturedAfterCancel`** hands a late capture to an operator; it moves nothing.
- **HP6.4 A hook `script` is ONE EXPRESSION**; real logic belongs inside the called API.
- **HP6.5 Bare identifiers**: `resource`, `payment`, `API`; never `this.resource`.
- **HP6.6 `resource` is typed PER TRIGGER**: a refund has no `orderId`, take `payment.orderId`.
- **HP6.7 Guard the row**, and `API.<name>` is exact, case-sensitive, depth one.
- **HP6.8 Hook failure does not roll back the state transition**: a replay must converge.

### 7. The refund saga: [`07-refunds.md`](howto-payment-flow/07-refunds.md)

- **HP7.1 `RefundAction`** is full without `refundAmountProperty`, partial with it.
- **HP7.2 No idempotency-key field on `RefundAction`.**
- **HP7.3 The refund is issued AFTER the row is cancelled**: `refund_pending` until it converges.
- **HP7.4 `PARAM_UNUSED` is blind to PropRefer reads.**
- **HP7.5 `ValidationAction.description` is REQUIRED**; `errorStatus` is one of nine strings, never `"402"`.
- **HP7.6 The raw refund route** is not your business rule; point clients at your API.

### 8. Events and notifications: [`08-events.md`](howto-payment-flow/08-events.md)

- **HP8.1 Topics are authored BARE**; the codename prefix is added on the wire.
- **HP8.2 Notification bindings** use the same bare name; targets rooted at the RECORD.

### 9. Validate, verify, report: [`09-validate-verify-report.md`](howto-payment-flow/09-validate-verify-report.md)

- **HP9.1 Design-time gate** at zero errors; the two pilot warnings are deliberate.
- **HP9.7 Card-data rule**: never real card data; a provider TEST token.
- **HP9.8 The lane report** names every deviation and the final validator counts.
