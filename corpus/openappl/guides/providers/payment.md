---
title: "Payment providers: behaviour rules"
---

# Payment providers: behaviour rules

This page states the payment provider behaviour that every conforming compiler
must honour: what a blueprint can rely on per brand, how webhooks are
verified, how amounts and ids are shaped, how provider states map to the
generated service's states, and the quirks found on real provider accounts.

It complements the generated provider catalogue,
[paymentProvider](../../spec/providers/paymentProvider.md), which lists every
configuration key per brand (type, secret, required, allowed values,
defaults), the per-brand live/test detection rule, the origin of a plan's
`providerPlanId` and whether a webhook endpoint can be provisioned by a
program. Those tables are not repeated here.

The flows that use these rules are described in
[Payment workflow](../capabilities/payment-workflow.md) and
[3-D Secure and buyer redirects](../capabilities/payment-3ds-and-redirects.md);
the actions in [PaymentAction](../actions/payment-action.md),
[RefundAction](../actions/refund-action.md) and
[PayoutAction](../actions/payout-action.md).

## Design brief

Read this first: what a blueprint can rely on from every payment provider brand, and which choices shape the design. Brand-specific facts are on the vendor pages.

### The provider family at a glance

| Question | Answer |
|---|---|
| Where is a provider declared? | `projectSettings.paymentProvidersSettings.paymentProviders[]`: a unique `name`, a `provider` brand, optional `capabilities`, a `configuration` list of `{ "name", "value" }` items, and for marketplace entries `kycOnboarding` and `payoutCadence`. |
| Which brands exist? | `stripe`, `paypal`, `iyzico`, `adyen`, `paddle`, `lemonsqueezy`, `mangopay`, `custom`. Several entries may share a brand (a test and a live account). |
| How is an entry chosen? | By `providerName` on every payment action and on every `checkout`, `subscription` or `marketplace` opt-in. There is no default entry, and the name must resolve. |
| What does the generated service add? | Per entry, the webhook route `POST /v1/payments/webhook/<providerName>` (a `GET` for Mangopay), which stores each event in `sys_paymentEvent` and dispatches it to the state machines of the objects that opted in; and `GET /v1/payments/mock-status`, which reports per provider whether it is on the mock. |
| Where do secrets go? | Never as a literal in the blueprint. The key item stays on the entry with an empty value and the deployment supplies it. |
| Is there a non-provider payment path? | No. Charging, refunding, subscribing and paying out run only through payment entries. A service of your own is a `custom` entry. |

### Decisions that change the design

- **Capabilities only narrow.** Leave `capabilities` null unless you narrow a brand's defaults. A call the entry cannot do is refused with `CapabilityLimitedError`. Pick the brand from what the product needs: subscriptions, marketplace, saved cards, disputes.
- **Subscription semantics differ per brand.** `hosted` (the provider runs the cycle), `tokenized` (the service recharges a stored token each period, with bounded dunning), `checkout-driven` (Lemon Squeezy) or `unsupported` (Mangopay). The choice decides whether you design a plan catalog, recharge timing and dunning.
- **Merchant of record.** On Paddle and Lemon Squeezy the provider owns tax. The host invoice and tax bridge is suppressed, and the payment lifecycle and capture gate still run.
- **Who completes a payment** is fixed per brand. PayPal needs exactly one authored `PaymentAction` with `stage: complete`. Stripe, Adyen, iyzico, Lemon Squeezy and Mangopay need none. Paddle: read its vendor page. Never author a Business API to receive a webhook.
- **The service decides routing, amount and capture.** Money routing, capture mode, payment source and 3-D Secure are never the caller's. `providerOptions` keys that touch them are refused, so do not design a flow that passes them.
- **Cards.** A card is saved while paying only under `objectSettings.checkout.configuration.storePaymentMethod: true` or `objectSettings.subscription.configuration.storePaymentMethod: true`. Raw card entry exists only on an iyzico entry with `directCardEntry: true`.
- **Marketplace.** Several order objects can charge sellers onboarded on one object through `sellerAccountObject`. One order is one seller's split or the platform's own sale, never a mix. The seller routing is read from the persisted order row, so protect its seller column.
- **Test and live.** An entry with missing required credentials runs on an in-process mock. A live-detected credential is refused on a non-production deployment unless `allowLiveInPreview` is set. Test on a separate sandbox entry.

### Never hand-build

- The webhook route, signature verification and event storage.
- Idempotency, start claims, resume of an open payment and the capture lifecycle (once per payment).
- Provider-refusal mapping: named problem answers such as `PAYMENT_PROVIDER_UNAVAILABLE`, `PAYMENT_DECLINED` and `PAYMENT_PROVIDER_REQUEST_REJECTED`. A buyer screen branches on `reason`, not on vendor text.
- Fraud-review holds, the tokenized recharge scheduler and the default-card rule.
- The state mapping of subscriptions across brands and the shared marketplace rules (suspension, held payouts).

### Read on when

| When you... | Read |
|---|---|
| Name an entry, check capabilities, or find why an entry is on the mock | [Entries and selection](#entries-and-selection), [Capabilities](#capabilities), [Required to construct versus required to verify webhooks](#required-to-construct-versus-required-to-verify-webhooks), [Mock mode, test and live](#mock-mode-test-and-live) |
| Register the provider's webhook URL or debug a webhook | [The webhook route](#the-webhook-route) |
| Show a payment error to the buyer | [When the provider refuses a live call](#when-the-provider-refuses-a-live-call) |
| Pass `providerOptions` or card data | [Caller-supplied options a provider never receives](#caller-supplied-options-a-provider-never-receives) |
| Decide who completes a payment, handle retries and resuming | [Who completes a one-time payment](#who-completes-a-one-time-payment), [Attempts, idempotency and resuming](#attempts-idempotency-and-resuming) |
| Save cards, set the default card, handle fraud review | [Stored payment methods](#stored-payment-methods), [Fraud review holds](#fraud-review-holds) |
| Design subscriptions | [Tokenized subscriptions](#tokenized-subscriptions), [Subscription state mapping across brands](#subscription-state-mapping-across-brands) |
| Design a marketplace | [Marketplace rules shared by every marketplace brand](#marketplace-rules-shared-by-every-marketplace-brand) |
| Configure one brand | [Vendors](#vendors): [Stripe](payment/stripe.md), [PayPal](payment/paypal.md), [Adyen](payment/adyen.md), [Paddle](payment/paddle.md), [Lemon Squeezy](payment/lemonsqueezy.md), [Mangopay](payment/mangopay.md), [iyzico](payment/iyzico.md), [custom](#custom) |

## Family rules

### Entries and selection

- A payment provider is a named entry in
  `projectSettings.paymentProvidersSettings.paymentProviders[]`: a unique
  `name` (a `codeName`), a `provider` brand (`stripe`, `paypal`, `iyzico`,
  `adyen`, `paddle`, `lemonsqueezy`, `mangopay`, `custom`), optional
  `capabilities`, a `configuration` list of `{ "name": <key>, "value": <value> }`
  items, and, for marketplace entries, `kycOnboarding` and `payoutCadence`.
- Several entries may share one brand (a test and a live account, a one-time
  account and a marketplace-only account).
- There is no project-wide default payment provider. Every payment action
  (`PaymentAction`, `RefundAction`, `SubscriptionAction`, `PayoutAction`) and
  every data-object `checkout` / `subscription` / `marketplace` opt-in names
  its entry with `providerName`; the name must resolve.
- A compiler validates: the name format and uniqueness, the required
  configuration keys per brand, that `providerName` resolves, that the
  action's stage (start, complete, refund, subscribe, payout, dispute) is
  supported by the resolved entry's capabilities, and that `kycOnboarding` /
  `payoutCadence` appear only on an entry with the matching capability.
- A secret configuration value is never written as a literal in the blueprint
  and a `{ "secretName": ... }` object is not a supported value for a payment
  key. The key item stays on the entry with an empty value and the deployment
  supplies the value. A required key whose item is deleted counts as missing,
  which puts the entry into mock mode.
- Payments run only through payment provider entries: there is no
  general-integration path for charging, refunding, subscribing or paying
  out. A non-PSP service (a market-data feed) is a general integration; its
  payment side, if any, is a `custom` payment entry.

### Capabilities

- Each brand has default capability flags: `supportsOneTime`,
  `supportsRefundsFull`, `supportsRefundsPartial`, `supportsSubscriptions`,
  `supportsProration`, `supportsMarketplace`, `supportsConnectedKYC`,
  `supportsDisputes`, `supportsSavedCards`, `supportsApplePayGooglePay`,
  `supports3DSecure`, `supportsDefaultCard`, `isMerchantOfRecord` and
  `webhookStyle` (`hmac`, `rsa-pub`, `cert`, `signature`, `refetch`; no brand
  uses `rsa-pub`). See [PaymentCapabilities](../../spec/PaymentCapabilities.md).
- An entry's `capabilities` may only NARROW the brand's defaults, never widen
  them. Leave it null unless narrowing (a Stripe entry used only for one-time
  donations sets `supportsSubscriptions: false`).
- A call against a capability the entry does not have is refused with
  `CapabilityLimitedError` (at design time where the compiler can see it, at
  run time otherwise; a generic saved-method route the brand cannot serve
  answers `400 CapabilityLimitedError` before the adapter runs).
- `isMerchantOfRecord: true` (Paddle, Lemon Squeezy): the provider owns tax.
  The generated service emits no tax lifecycle hooks and suppresses the host
  invoice / tax bridge, but the payment lifecycle, the capture amount gate,
  the ticket transition and settlement still run.
- `supportsSavedCards` on a brand that vaults on its own side (Paddle, Lemon
  Squeezy) means retention only; the separate flags `supportsMethodAttach`,
  `supportsMethodDetach` and `supportsMethodList` say what the generic
  saved-method routes can do.
- Each brand declares a `subscriptionSemantics`: `hosted` (the provider runs
  the billing cycle: Stripe, PayPal, Paddle, iyzico by default),
  `tokenized` (the generated service recharges a stored token every period:
  Adyen, iyzico in tokenized mode), `checkout-driven` (a subscription is
  created only by a hosted checkout the buyer completes: Lemon Squeezy) or
  `unsupported` (Mangopay).

### Required to construct versus required to verify webhooks

- Most required keys are required to CONSTRUCT the adapter: without them the
  entry is not built live (it runs in mock mode). `paypal.webhookId`, a webhook
  key by name, is one of them.
- A few keys verify inbound webhooks only (catalogued
  `requiredFor: "webhook"`): `adyen.hmacKey` and `paddle.webhookSecretKey`.
  The Stripe signing secret is not a configuration key at all: it is
  provisioning state captured when the endpoint is created.
- An entry missing only a webhook-verification key is constructed LIVE: it
  charges, refunds, reads intents and pays out against the real account and
  is not sent to the mock. The credential report names the missing value as
  webhook-only, and the webhook route refuses by name: `401`,
  `errorCode: SIGNATURE_UNVERIFIABLE`, detail beginning
  `webhook_verification_unconfigured`, never a silent `200`.
- `SIGNATURE_UNVERIFIABLE` (no signing key configured: no event will ever
  verify, so payment state will not advance by webhook) is a different answer
  from `SIGNATURE_INVALID` / `signature_verification_failed` (a delivery whose
  signature did not check out). Nothing is persisted in either case.

### Mock mode, test and live

- An entry whose required credentials are missing runs against an in-process
  mock of the brand (no network, no real money, mock state lost on restart),
  with a loud warning naming what is missing. On a production deployment this
  is reported at ERROR, never silently mocked away. `GET
  /v1/payments/mock-status` reports, per provider, whether it is on the mock
  (`"mock": false` for a live entry) and the detected key mode.
- Whether a credential moves real money is detected from the entry's own
  configuration by the brand's rule in the catalogue (`key-prefix`,
  `base-url`, `environment-field` or `none`). Only the catalogued prefix
  strings may ever be echoed into a log or an error, never any further part
  of a key.
- A credential detected `live` is refused on a non-production deployment
  unless the entry sets `allowLiveInPreview`. A non-production deployment of
  a project whose entry holds live keys can otherwise make real charges: test
  on a separate sandbox entry.
- A mock hint (`providerOptions.mockScenario`, `metadata.mockScenario`,
  `providerOptions.metadata.mockScenario`) reaches an adapter only on its
  in-process mock; on a live transport it is removed before the request is
  built, on every brand.
- A mock that cannot serve a call refuses it by name (`501
  MOCK_UNHANDLED_PATH`) and sends nothing.

### The webhook route

- The generated service mounts `POST /v1/payments/webhook/<providerName>` for
  every payment entry; nothing is authored for it. It verifies the delivery
  over the RAW body, parses it into the normalised event taxonomy, stores the
  event in `sys_paymentEvent` and dispatches it to the state machines of the
  objects that opted in (checkout intent, subscription, dispute, payout),
  which write the `sys_<X>Payment` / `sys_<X>Subscription` rows and run the
  `lifecycleHooks`.
- A Business API is never authored to receive a webhook, and no
  `PaymentAction` stage is run from a webhook: the stages that need the order
  owner's session (`complete`, `callback`) cannot be driven by a
  notification.
- A brand whose hooks are GET requests (Mangopay) gets
  `GET /v1/payments/webhook/<providerName>` instead.
- Events are deduplicated by event id: a redelivery records and runs nothing
  twice. A capture lifecycle (`afterPaymentCaptured`, the invoice bridge, the
  settlement accrual) runs exactly once per payment, whichever path recorded
  the capture first (start answer, return route, webhook, refresh, sweeper).
  The report that applied it is named on the ticket
  (`metadata.captureLifecycleEventId`) and every other capture report of the
  payment is refused.
- A webhook whose capture cannot be confirmed (the capture gate reads the
  payment back and it is not captured) is stored `skipped` with an error
  message starting `capture refused, lifecycle not applied:`; such a row never
  counts as the payment's recorded capture. A read-back that fails leaves the
  event for the replay worker; it is never refused or recorded as an amount
  mismatch on that account.
- A capture whose amount or currency differs from the ticket is recorded
  `amount_mismatch` and fires no capture lifecycle.

### When the provider refuses a live call

A present key is not necessarily an allowed key. Payment routes answer a
provider refusal with a named problem+json, never a bare `500`:

| Provider said | HTTP | `errorCode` | `detail` |
|---|---|---|---|
| credential wrong, expired, or not permitted this call | `502` | `PAYMENT_PROVIDER_UNAVAILABLE` | The payment provider could not complete the request |
| provider unreachable, 5xx or rate-limited | `502` | `PAYMENT_PROVIDER_UNAVAILABLE` | The payment provider could not complete the request |
| the money movement was declined | `402` | `PAYMENT_DECLINED` | The payment was declined by the provider |
| it rejected the request itself (bad parameter, unknown object, account not activated) | the provider's own `4xx` | `PAYMENT_PROVIDER_REQUEST_REJECTED` | The payment provider rejected the request |
| a refusal written into a SUCCESS answer (iyzico: HTTP 200 with `status: "failure"`) | `422` | `PAYMENT_PROVIDER_REQUEST_REJECTED` | The payment provider rejected the request |

- **The status is the service's own.** An upstream `401` / `403` is never
  reflected: the provider rejected the DEPLOYMENT's credential and has said
  nothing about the caller's authorisation.
- **Vendor text stays server-side.** The response carries the fixed detail
  and nothing else; the provider's message (which routinely names live
  objects), the provider name and a classified reason (`authentication`,
  `permission`, `declined`, `unavailable`) are logged at error level under
  `PaymentProviderFailure`; an unclassified rejection's vendor sentence is
  logged under `PaymentProviderRequestRejected`. A subscribe or plan change
  also logs its plan reference (`providerPlanId`, at most 128 characters;
  an unclassified subscription refusal carries it on
  `SubscriptionProviderRefusedCause`); it never enters the response.
- **Recognition is narrow.** Only a failure the adapter classified while it
  still held the raw provider error is mapped this way; every other error is
  a generic `500` with the message suppressed. The mapping covers every brand,
  including transport failures and PayPal's separate OAuth step. Each adapter
  must classify at the place its errors actually leave (a new brand must mark
  that egress).
- **Additive members.** A decline (`402`) and a request rejection may carry
  `providerErrorCode`: the provider's own error CODE, only when it is 1 to 64
  characters of `[A-Za-z0-9_.-]`, never its sentence. A card-validation
  refusal also carries a `reason`, one of: `card_number_invalid`,
  `card_expired`, `card_expiry_invalid`, `card_cvc_invalid`,
  `card_holder_name_invalid`, `card_not_supported`. A buyer UI branches on
  `reason` and shows a generic message when there is none. The per-brand code
  tables are under Stripe and iyzico below.
- The same members ride every surface: the generated payment routes, a
  `PaymentAction`'s `actionFailures` entry after the API's write, its
  `checkout.onPaymentError: "continueRoute"` failed outcome, and the
  request's own answer when the action runs before the write.

### Caller-supplied options a provider never receives

Money routing, capture mode, amount, payment source and 3-D Secure are the
generated service's decisions, never the caller's:

- `providerOptions` keys that would change them are refused with
  `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED` before the provider is called
  (the per-brand lists are below; Stripe's full allow-list is
  [Caller provider options](payment/stripe.md#caller-provider-options)). A literal
  `providerOptions` the blueprint fixes is checked against that list at
  validation.
- Money-routing fields (a credited wallet, a fee, a sub-merchant key or
  price) sent by a caller are refused with `400 PAYMENT_ROUTING_FIELD_FORBIDDEN`.
- A start that carries card data (`cardInfo`) or a `saveCard` flag (any
  non-null value, `false` included) on an entry that does not take a card is
  refused `400 PAYMENT_DIRECT_CARD_NOT_ENABLED` before the card is read and
  before the provider is called, on every start door (the start route, in
  `paymentUserParams` or at the body root, a `PaymentAction` start, the
  marketplace arm, the thin action shims). Only an iyzico entry with
  `directCardEntry: true` takes a card. Card fields are kept out of order
  hints, intent metadata and start answers on every brand.

### Who completes a one-time payment

| Brand | Start answer | Who records the capture | Authored "complete" stage |
|---|---|---|---|
| Stripe | `client_secret`; the browser runs the 3-D Secure step | Stripe finishes the intent; the webhook or the refresh backstop records it | none |
| PayPal | approval link in `redirectToUrl` | a `PaymentAction` stage `complete` (one session Business API) captures | yes, exactly one |
| Adyen | an Adyen action, or a final result | the generated complete route sends the details; the notification settles | none (never author one) |
| Paddle | `redirectToUrl` to Paddle checkout | the webhook | see Paddle below |
| Lemon Squeezy | `redirectToUrl` to the hosted checkout | the webhook (`order_created`) | none |
| Mangopay | `redirectToUrl` to the hosted pay-in | the hook (re-read) or the refresh backstop | none |
| iyzico | hosted form URL, or 3-D Secure HTML | the generated return routes, else the webhook | none |

The generated `PATCH /v1/refresh<x>payment/:orderId` re-reads the payment and
is the backstop when a webhook is late. A generated
`/v1/complete<x>payment/:orderId` route exists only for Adyen-bound objects.

### Attempts, idempotency and resuming

- Each start attempt of an order carries the attempt key
  `mbs-<orderId>-<attempt>` (the idempotency key, and the `conversationId` /
  reference where the brand takes one). A retry of the SAME attempt carries
  the same key; only a new attempt gets a new one.
- A start that fails without a definite refusal (lost connection, timeout,
  5xx) is an UNKNOWN outcome, never a decline: it keeps its claim and its key
  (the buyer sees `502 PAYMENT_PROVIDER_UNAVAILABLE`). A retry inside the
  start-claim TTL (default 300000 ms, 5 minutes) answers `409
  PAYMENT_START_IN_FLIGHT`; the start that takes a stale claim over first
  looks the earlier charge up and adopts it, and answers `502` with
  `errorCode: PAYMENT_START_OUTCOME_UNKNOWN` (posting nothing) when it cannot
  decide. A new attempt key is minted only after a definite refusal.
- Every provider call is bounded by half the start-claim TTL, at most 60 s
  and at least 5 s, with no SDK-level network retry (the retake under the
  same key is the retry). Keep the TTL at 10 s or more; below that the 5 s
  floor is more than half of it.
- A capture webhook of a charge whose start answer was lost (the claim is
  held, the ticket never recorded the payment) is deferred while the claim is
  fresh (retried from 30 s on, up to the claim's stale instant, with no
  replay attempt spent) and then binds the payment to the claim whose key it
  carries: the ticket reads `success` and the capture lifecycle runs once,
  with no retake (log WARN `PaymentStartClaimBoundByCapture`).
- A start of an order whose payment is still open returns THAT payment
  (`pendingIntentReused: true`) when the amount, the currency and the
  payment method are unchanged. A start that names another method, a method
  where the open payment had none, or none where it had one is refused `409
  PAYMENT_START_INTENT_PENDING` before anything is charged (the ticket
  records the start's method as `metadata.startMethodRef`). A start never
  re-confirms an open payment with another method server-side.

### Stored payment methods

- A card is kept while paying only under a stored-method opt-in on the order
  object, read at design time, never from the request:
  `objectSettings.checkout.configuration.storePaymentMethod: true` (a
  checkout-only order) or
  `objectSettings.subscription.configuration.storePaymentMethod: true` (an
  order that also carries a subscription block). A `storeMethod` in the
  request body is ignored and a body-supplied recurring model / initiator is
  ignored.
- The generic save route `POST /v1/payment-methods/add` resolves the
  signed-in caller's own provider customer (creating the customer and the
  (userId, providerName) mapping on first use) when `customerId` is omitted;
  a `customerId` that is sent must be the caller's own, or the route answers
  `403` before the provider is called.
- The add route checks a raw card's expiry for every brand before the
  customer is resolved: an ended expiry month is `400 PAYMENT_CARD_EXPIRED`
  (`reason: card_expired`); a month outside 1 to 12, or a year that is not two
  (`30`) or four (`2030`) digits, is `400 PAYMENT_CARD_EXPIRY_INVALID`
  (`card_expiry_invalid`); a missing month or year is `400 MISSING_PARAMETER`.
  A card is valid through the last day of its expiry month; "this month" is
  read in UTC-12, so no card still valid anywhere is refused. A two-digit year
  is `20YY`.
- A start that names a saved method proves the caller owns it before the
  provider is called; a method of another customer is refused `403
  PAYMENT_METHOD_NOT_OWNED`, before any charge or enrolment.
- **The default card.** At most one live card per (`userId`, `providerName`)
  carries `isDefault: true` (the database enforces it; a buyer with cards on
  two entries has two defaults). The first card filed for a scope becomes its
  default on every filing path; a later card moves the default only when it
  asks (`makeDefault: true` beside `saveCard: true`, or `isDefault` /
  `makeDefault` on the add route; `makeDefault` without `saveCard: true` is
  `400 PAYMENT_CARD_INVALID`), or through
  `POST /v1/payment-methods/default/:paymentMethodId`, which clears the other
  default and retries when a concurrent set lands in between. Deleting the
  default promotes the most recently saved remaining card. A scope that holds
  cards and no default (cards filed before these rules) elects its most
  recently saved card once at boot (`PaymentMethodDefaultsElected`) and at its
  next save or delete. A card row with no `providerName` is outside these
  rules. A brand with no per-customer default (`supportsDefaultCard: false`)
  treats the stored `isDefault` as the source of truth and `setDefault` as a
  quiet no-op.
- **The 3-D Secure verified mark** (`threeDSVerified`, `threeDSVerifiedAt` on
  the stored-method row) is written only by the generated service through the
  identity owner's machine-only write; no request body, card attach or webhook
  payload can set it, and a human session or forwarded buyer token is refused
  there. It needs an identity owner (auth) service: without one no card is
  ever marked. Adding the same card again resets it before the row is
  persisted. Every start that charged a proven stored card records it on the
  ticket (`metadata.storedMethodCharged`), and the dispute machine resets
  that card's mark on `dispute.opened`, `dispute.evidence_required` and
  `dispute.lost` (`PaymentMethodThreeDSVerifiedReset`; an owner `4xx` is
  logged `PaymentMethodThreeDSResetNotRecorded`, a `5xx` fails the event so
  the replay retries it). A failed mark is logged
  `PaymentMethodThreeDSVerifyNotRecorded` and never changes a settled
  payment: the card is forced through 3-D Secure again on its next charge.
  The identity owner service must be built from the same generation as the
  services that carry the payment layer; an identity owner that lacks the
  machine routes leaves the mark unset (an unambiguous unknown-route `404`
  logs ERROR `PaymentIdentityOwnerOutdated`).
- **Operator reset of the mark.** After a chargeback confirmed out of band, a
  platform operator calls
  `POST /v1/payments/admin/reset-threeds/<objectName>/<orderId>` with
  `{ "reason": "..." }` (1 to 500 characters). The route resets the card in
  `metadata.storedMethodCharged` (else `metadata.threeDSVerifyMethod`); the
  ticket supplies the tenant, never the caller or the body. It is emitted for
  Stripe and iyzico checkout objects with an identity owner, behind the
  payment-operator gate and the platform role gate (`superAdmin`, `admin`,
  `saasAdmin`; on a multi-tenant project `superAdmin` and `saasAdmin`). The
  operator and reason are audited; a repeat is safe. Answers: `200` with
  `{ "status": "OK", "statusCode": 200, "objectName": ..., "orderId": ...,
  "threeDSVerified": false }`; `404` for an unknown object or ticket; `409
  THREEDS_RESET_METHOD_NOT_RECORDED`, `409 THREEDS_RESET_PROVIDER_MISMATCH`,
  `409 THREEDS_RESET_TENANT_REQUIRED`; `502 THREEDS_RESET_NOT_RECORDED` when
  the identity owner refused or was down (retry).
- **Mixed-brand objects.** A `PaymentAction` that names an entry of another
  brand than the order object's checkout proves ownership through that
  brand's manager, which does not read the mark: such charges keep 3-D
  Secure.

### Fraud review holds

A brand that captures before its fraud review ends (Stripe Radar, iyzico
`fraudStatus`) is held by one rule:

- While the review is open the ticket stays `started` with
  `paymentStatus: "FRAUD_REVIEW"`: no `afterPaymentCaptured`, invoice bridge
  or settlement accrual. A new start of the order answers `409
  PAYMENT_START_INTENT_PENDING`: neither the old intent nor a second charge.
- A rejected review settles the ticket `failed` with `paymentStatus:
  "FRAUD_REJECTED"` and `afterPaymentFailed`; an approved one settles
  `success` and runs the capture lifecycle exactly once.
- A checkout service bound to such a brand runs a review sweeper: it re-reads
  every ticket held `FRAUD_REVIEW` on a backoff (first on the next pass, then
  5 minutes, doubling per read up to 6 hours), and stops 7 days after it first
  saw the review with one `PaymentProviderReviewSweepExpired` WARN (a manual
  refresh still settles it). The schedule is kept on the ticket
  (`metadata.providerReviewSweep`, dropped when the payment is started again)
  and each read is claimed by a compare-and-set on the ticket's `updatedAt`,
  status and payment, so replicas never read one ticket twice. The default
  pass interval is 5 minutes; `0` disables it.

### Tokenized subscriptions

Where the generated service owns the cycle (Adyen, iyzico tokenized mode):

- A recharge scheduler makes one pass at boot and then one every interval
  (default 900000 ms, 15 minutes; `0` disables it, logged at boot). Each pass
  charges the rows whose `nextRechargeAt` is due (stamped at subscribe from
  the plan interval, advanced on every successful recharge) for the plan's
  amount on the subscription's stored method. A pass is single-flight per
  process; across replicas an overlap is one charge (idempotency key per
  cycle, a conditional cycle claim) and one stamp (anchor-guarded advance).
- A subscribe that cannot compute `nextRechargeAt` (the plan reference is not
  in the local catalog, or the row has no interval) logs
  `SubscriptionRechargeAnchorUnresolvable`: such a row is active but never
  selected.
- Every recharge is recorded on `sys_<X>Payment` as the subscription's own
  ticket (`orderId` = the subscription row id, re-pointed each cycle,
  `paymentId` = the provider's reference, `metadata.recharge: true`), so the
  provider's notifications reconcile a recharge through the same intent
  machine as a checkout. A tokenized subscription opt-in implies that table
  and machine even on an object with no checkout block.
- Dunning is bounded: a refused recharge moves the row to `past_due` and is
  retried once a day, at most `subscription.configuration.maxDunningAttempts`
  times (default 4); the attempt that reaches the cap applies
  `dunningExhaustedState` (`cancel`, the default, or `pastDue`) and clears
  `nextRechargeAt`. A stored method that cannot be resolved puts the row
  `past_due` at once, with one warning, instead of a retry every pass.

### Subscription state mapping across brands

- Delinquency normalises to `subscription.past_due` (row `active ->
  past_due`, `afterSubscriptionPastDue`). Only a healthy status (`active`,
  `trialing` / `on_trial`) on a generic update normalises to
  `subscription.renewed`; any other status on a generic update (`paused`,
  `canceled`, `expired`, missing, or one the provider adds later) normalises
  to `unknown`: recorded on `sys_paymentEvent`, moving no state and running no
  hook, so `afterSubscriptionRenewed` never runs for a paused or canceled
  subscription and a delinquent update never flips a `past_due` row back to
  `active`. The dedicated paused / canceled / expired events are the single
  producers of those transitions.
- `subscription.expired` fires only on brands that have an expired state;
  on Paddle and on iyzico webhooks a natural end arrives as `canceled`. This
  is a recorded provider difference, not a mapping gap: entitlement logic must
  read `statusLiteral: "canceled"` as well.
- Grant a plan on `active` (`afterInvoicePaid` / `afterSubscriptionRenewed`);
  `afterSubscriptionCreated` fires at creation on brands where creation and
  first payment are separate (Stripe), paid or not.

### Marketplace rules shared by every marketplace brand

- **One seller object, many order objects.** An order object that charges a
  seller onboarded on another object names it with `sellerAccountObject` in
  its marketplace block. Every seller lookup of the order object (the
  split-at-charge, the payout destination, the payout gate, the settlement
  release, the earnings ledger) then reads the seller object's
  connected-account table, keeping provider and tenant scoping (another
  tenant's seller matches nothing). The order row's `sellerAccountProperty`
  holds the seller's PROVIDER key (the connected-account row's
  `providerAccountId`), copied from the seller row at order creation; a local
  row id resolves as a fallback. Without the pointer the order object looks in
  its own (empty) table and the first paid checkout answers `400
  SELLER_ACCOUNT_UNRESOLVED`. The order object never provisions a seller at
  charge time; never create a connected account with an order object as
  `ownerModel`. The declaration is provider-neutral.
- Design time: `SELLER_ACCOUNT_OBJECT_SUGGESTED` (hint: another object of the
  service onboards sellers on the same provider); refused:
  `SELLER_ACCOUNT_OBJECT_NOT_FOUND`, `SELLER_ACCOUNT_OBJECT_SELF`,
  `SELLER_ACCOUNT_OBJECT_NOT_MARKETPLACE`,
  `SELLER_ACCOUNT_OBJECT_PROVIDER_MISMATCH`,
  `SELLER_ACCOUNT_OBJECT_SETTLEMENT_MODE_MISMATCH`,
  `SELLER_ACCOUNT_OBJECT_TENANT_MISMATCH`,
  `SELLER_ACCOUNT_OBJECT_WITH_ONBOARDING` (it would mint a seller per order
  row), and `SELLER_ACCOUNT_OBJECT_LANGUAGE_UNSUPPORTED` from a compiler that
  does not implement it. A chain or a cycle (a seller object that itself names
  a `sellerAccountObject`) is not refused at design time but resolves nothing:
  point straight at the object that onboards.
- **One routing per basket.** An order is either one seller's split or the
  platform's own sale; a basket that mixes sellers, or seller and own items,
  is not supported: split it into one order per seller.
- The routing is read from the PERSISTED order row, never from the request:
  whoever can write the order row's seller column decides which seller a sale
  belongs to, so protect that column with access rules.
- **Platform suspension.** `platformSuspended` on a seller's connected
  account is the platform's decision, set only by an operator through
  `POST /v1/payments/connected-accounts/:accountId/suspension` with
  `{ "suspended": true, "reason": "..." }` (a reason is required to suspend)
  or `{ "suspended": false }`. It is independent of the provider: `kycStatus`
  and `payoutEnabled` keep reporting the provider, and a refresh never changes
  the suspension. Every call is audited in `metadata.platformSuspension` and
  `metadata.platformSuspensionHistory` (the last 20; `actorId` is the
  operator session's user) and logged `PaymentConnectedAccountSuspension`. A
  new split charge to a suspended seller is refused `409
  SELLER_ACCOUNT_SUSPENDED` before the provider call; every payout is held
  (`seller_suspended`), and a `provider_driven` `PayoutAction` (which books
  nothing to hold) is refused `409 SELLER_PAYOUT_HELD`. The next payout pass
  after the suspension is lifted sends what was held.
- **Held payouts on the provider's word.** A brand whose account events set
  `payoutEnabled` both ways (capability `reportsSellerPayoutState`: Stripe,
  Mangopay, PayPal) holds a seller with `payoutEnabled: false`
  (`seller_payouts_disabled`). Adyen does not hold on it (a verdict-less
  notification can turn it off with no reliable way back); iyzico reports no
  such state.

## Vendors

Each brand has its own page with its capabilities, webhook signature, amount and id
shapes, event mapping, flows and quirks. Read only the page of the brand the
blueprint names in `provider`.

| Brand | In one line | Page |
|---|---|---|
| `stripe` | The broadest surface (one-time, saved cards, subscriptions, refunds, 3-D Secure, wallets, Connect marketplace, disputes); the reference adapter. | [Stripe](payment/stripe.md) |
| `paypal` | One-time (Orders v2), subscriptions, refunds, marketplace (Payouts, Partner Referrals) and disputes. | [PayPal](payment/paypal.md) |
| `adyen` | Full surface: one-time, subscriptions through stored tokens, marketplace (Adyen for Platforms), KYC and disputes. | [Adyen](payment/adyen.md) |
| `paddle` | Merchant of record for SaaS billing: subscriptions and one-time; no marketplace, KYC, transfer or payout surface. | [Paddle](payment/paddle.md) |
| `lemonsqueezy` | Merchant of record for SaaS billing, narrower than Stripe: no marketplace, dispute API, payouts or transfers. | [Lemon Squeezy](payment/lemonsqueezy.md) |
| `mangopay` | Wallet-based, marketplace first: every user is a sub-merchant; strong on KYC, transfers and payouts; no subscriptions. | [Mangopay](payment/mangopay.md) |
| `iyzico` | Turkish-market processor: one-time, subscriptions (hosted or tokenized), saved cards, refunds, sub-merchant marketplace. | [iyzico](payment/iyzico.md) |
| `custom` | The project's own payment implementation behind the same contract. | [custom](#custom) |

## custom

A configurable adapter that wraps the project's own payment implementation
behind the same contract (`baseUrl` required; `apiKey`, `webhookSecret`
optional). `capabilitiesOverride` is the explicit escape hatch for its
capability flags.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
