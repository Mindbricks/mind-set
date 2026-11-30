# How-to: the payment flow, page 1: what you author vs what the pattern emits

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

**Task shape.** The spec (`service-spec-<serviceName>`) describes an order
that is paid once — a basket becomes an order, the customer pays, the
money is captured, the goods ship, a paid order may be refunded. You
author ONE service that carries the domain order, opts into the two
patterns, and wires the payment lifecycle back into the order, then you
validate the blueprint before reporting.

**Prerequisites.** A payment provider declared at
`projectSettings.paymentProvidersSettings.paymentProviders[]`; you
reference it by its `name`. Credentials never belong in the blueprint.
Read `blueprint-authoring.md` first: its write loop, value-source rule and
validation gotchas apply unchanged here.

---


## 1. What you author vs what the pattern emits

Derive the inventory before writing anything (scaffold-then-fill). For a
cart + checkout + refund service the inventory is:

| You author | The pattern emits (never hand-add) |
|---|---|
| The domain `order` object (section 2) and its `orderItem` object | `sys_<Order>Payment` (the payment TICKET), `sys_<Order>Refund`, `sys_paymentEvent`, plus the project-level `sys_paymentCustomer` / `sys_paymentMethod` on the auth service |
| `shoppingCartConfig` (section 3) and the bridge APIs that replace disabled cart routes | The `cart` / `cartItem` objects and the cart router (`GET /cart`, `PUT|DELETE /cart/items/:barcode`, `DELETE /cart/items`, `POST /cart/recalculate`, ...) |
| `objectSettings.checkout` on the order (section 4) | `PATCH /v1/start<order>payment/:orderId`, `PATCH /v1/refresh<order>payment/:orderId`, `GET /v1/<order>paymentbyorderid/:orderId`, `POST /v1/<order>refundpayment/:orderId`, `POST /v1/<order>mockauthenticate/:orderId`, `GET /v1/payments/mock-status`, `POST /v1/payments/webhook/:providerName`, `POST /v1/payments/checkout-return/:providerName` (iyzico hosted-form return), `POST /v1/payments/threeds-return/:providerName` (iyzico saved-card 3-D Secure return, emitted when an iyzico provider is configured), the `/v1/payments/admin/*` operator console incl. `simulate-capture` |
| The internal lifecycle-hook APIs (section 5) and the hooks (section 6) | The webhook verification, the payment state machine, the event dispatcher with its replay worker |
| The refund-bearing business APIs and the retry sweep (section 7) | The `sys_<Order>Refund` row and the ticket's `partially_refunded` / `refunded` transitions |
| Domain events (bare topics) and their notification bindings (section 8) | The wire envelope and the project-codename prefix |

**iyzico subscriptions (fw #6347).** A subscribe on an iyzico-bound
subscription object (`POST /v1/subscribe<order>/:orderId`, or a
`SubscriptionAction` `stage: "subscribe"`) does not create the subscription
at iyzico. It answers `statusLiteral: "pending_provider"`,
`providerSubscriptionId: "pending:checkout:<token>"` and a `checkoutForm`
(`checkoutFormContent`, `paymentPageUrl`, `token`): the frontend shows that
form, the buyer pays on iyzico's page, and the emitted
`POST /v1/payments/subscription-checkout-return/:providerName` reads the result
from iyzico, makes the row `active` (or `provider_failed`), runs
`afterSubscriptionCreated` once (only for an ACTIVE confirmation; another
iyzico status is written to the row with no event) and 303s to the
subscribe's `returnUrl` with `subscriptionId` and `status`. A cancel of a
row still `pending_provider` (raw `DELETE` route or `SubscriptionAction`)
reads the form first: a form that produced no subscription closes locally,
one that did is canceled at iyzico, and a later finish of a canceled form
does not revive the `canceled` row. Grant nothing on `pending_provider`, and author
no "confirm subscription" API. The buyer's email comes from the session (or
`metadata.buyer.email`); without one the subscribe answers
`400 SUBSCRIPTION_BUYER_EMAIL_REQUIRED`. On the mock, the form's
`checkoutFormContent` is a form that POSTs the token to that route, so
rendering it completes the subscription.

**DO-NOT-HAND-ADD list** (each one collides with the injected surface or
duplicates machinery that already exists): a `sys_*` twin of any object
above; a webhook route or a "payment status callback" API (on iyzico this
includes a "3-D Secure complete" API: the emitted threeds-return route calls
`3dsecure/auth` itself and runs the payment hooks once (iyzico's own webhook
for the payment does not run them again), so a design never authors a
`PaymentAction` `stage: "complete"` for iyzico; nor a "reconcile the
hosted form" job: iyzico's Checkout Form webhook settles a hosted-form
payment whose browser never came back, through the checkout-return route's
own row, once, fw #6344 - point the iyzico merchant panel's webhook URL at
`POST /v1/payments/webhook/:providerName`); a
payment-intent / provider-customer / card field family on the order, or a
column for iyzico's `cardUserKey` (the framework keeps ONE key per buyer
on `sys_paymentCustomer.cardStorageKey`, written machine-only on the
buyer's first card save, fw #6342), nor a "save my card" API for the hosted
form (with `checkout.configuration.storePaymentMethod: true` on an
iyzico-bound order - or `subscription.configuration.storePaymentMethod:
true` when the order also has a subscription block - the start opens the
form with the buyer's key and a card saved on it is filed in the ticket
owner's wallet when the payment settles, fw #6346), nor a "file the
webhook's method for the buyer" API (the event dispatcher files a
provider-reported stored method for the user who owns the provider
customer's mapping, through the auth service's machine-only
`attachPaymentMethodByCustomerIdForMachine`) (ONE
business reference column such as `paymentReference` is fine — it is
yours, written by your hook API, never by the pattern); a hand-built
refund library function (the `RefundAction` is the refund); a hand-built
ledger for balances (`ledgerSettings`). The emitted surface is listed by the
compiler contract (`openappl/compiler/09-04-payment.md` and
`openappl/compiler/12-derived-surface.md`): the system-router routes are the
pattern working, and the `sys_<Order>Payment` CRUD APIs the framework
injects (`getOrderPayment`, `listOrderPayments`, `getOrderPaymentByOrderId`,
`listPaymentEvents`, ...) are also not yours to twin.

**Stripe facts that decide what you author (#6346, #6347):**

- A Stripe payment needs NO complete API. Stripe finishes the intent after
  the browser's 3-D Secure step; the emitted webhook route records it and
  runs `afterPaymentCaptured`, `PATCH /v1/refresh<order>payment/:orderId` is
  the backstop. Never author a `PaymentAction` with stage `complete` for
  Stripe.
- Save the card while paying = the opt-in
  `objectSettings.subscription.configuration.storePaymentMethod: true` on
  the order object plus a `PaymentAction` with stage `start` / `simple`: the
  adapter sends `setup_future_usage: "off_session"` and the
  `payment_method.attached` webhook stores the card in `sys_paymentMethod`.
  It is never a request field (`providerOptions.setup_future_usage` is a
  400), and the emitted start route does not store cards.
- Subscriptions: a first payment that needs 3-D Secure answers
  `statusLiteral: "past_due"` plus `nextAction.clientSecret`; the frontend
  runs `stripe.confirmCardPayment(clientSecret)`, and `invoice.paid` makes
  the row `active`. Grant the plan on `active` (`afterInvoicePaid` /
  `afterSubscriptionRenewed`), not on `afterSubscriptionCreated`. A renewal
  needing the buyer reaches `afterInvoicePaymentFailed` with
  `resource.requiresAction` and `resource.hostedInvoiceUrl` (mail that link).
- Off-session Stripe charging is NOT supported: nothing charges a saved
  Stripe card while the buyer is away. Recurring money on Stripe is a
  Stripe subscription.
