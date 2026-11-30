---
title: "Payment providers: Stripe"
---

# Stripe

The Stripe rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

The broadest surface: one-time charges, saved cards, subscriptions, full and
partial refunds, 3-D Secure, Apple Pay / Google Pay, Connect marketplace
(account creation, KYC onboarding, transfers, payouts) and disputes. The
reference adapter the other brands target for parity.

## Capabilities

All flags true except `isMerchantOfRecord` (the platform is the merchant);
`supportsDefaultCard: true`; `subscriptionSemantics: "hosted"`;
`webhookStyle: "hmac"`.

## Webhook signature

- The `Stripe-Signature` header is verified over the RAW body with the
  endpoint's signing secret (`whsec_...`).
- The signing secret is provisioning state, not an authored key: the create
  call of a webhook endpoint returns it ONCE and it is never readable again,
  only rotatable (rotation is create-then-delete). Until a secret exists the
  webhook route answers `401 SIGNATURE_UNVERIFIABLE`; intent create, start and
  read stay live.
- The provisioned endpoint subscribes to exactly the events the adapter maps.
  When an endpoint for the service URL already exists, provisioning adds the
  missing mapped events to it (keeping its id and secret, never removing an
  event, leaving a `*` endpoint as it is) and reports `eventsAdded` /
  `eventsNotAdded`. Re-run it after every upgrade that maps new events.

## Amounts, metadata and ids

- Amounts are given to the contract in major units and sent to Stripe in
  minor units: 100 per unit for two-decimal currencies, no decimal for
  JPY / KRW / VND / CLP, three decimals for BHD / KWD / JOD / OMR / TND.
- Stripe metadata has three limits, all enforced before the call: at most 50
  keys (the lexicographic tail is dropped, protected keys kept), key names at
  most 40 characters (an overlong key is dropped, never truncated, since a
  truncated name is a different identifier at read-back), values at most 500
  characters (truncated). Every dropped key is named in one structured warn.
  A PROTECTED (load-bearing) key longer than 40 characters REFUSES the call:
  Stripe cannot carry it and completing without it would break the tenant
  guarantee; rename the column to 40 characters or fewer.
- Numbers, booleans and objects are flattened. Control fields (`_stripe`,
  `idempotencyKey`, `description`, `destinationBankAccountId`, `method`,
  `connectType`, `businessType`, `capabilities`) are stripped before
  forwarding.
- Idempotency keys are a first-class input on intent create and refund, and
  `metadata.idempotencyKey` on transfers and payouts. A checkout start sets
  its own (`mbs-<orderId>-<attempt>`).

## Idempotency, retakes and lost answers

- Stripe stores a keyed answer, including a keyed `500`: after a genuine
  Stripe 500, retries under the same key keep failing until the key expires
  (24 hours).
- A call over its budget fails with Stripe's connection error, an UNKNOWN
  outcome: the start keeps its claim and key (`502
  PAYMENT_PROVIDER_UNAVAILABLE`), a refund keeps its reservation, nothing is
  read as a decline.
- **A retake past the key's lifetime.** Stripe keeps a key at least 24 hours
  and may forget it after that, so a retake of a claim older than 23 hours
  (measured from the attempt's FIRST post, recorded on the ticket as
  `metadata.startAttemptAtMs` and kept across retakes and processes) does not
  rely on it. Every keyed create writes its key on the PaymentIntent as
  `metadata.mbStartKey` (next to `metadata.orderId`; both are protected and
  never dropped by the 50-key cap). The retake first searches intents by
  `metadata['orderId']`:
  - an intent carrying this attempt's key is adopted and nothing is posted
    (WARN `StripeStartRetakeAdopted`); an adopted intent the earlier post was
    refused on (`requires_payment_method` with a card `last_payment_error`)
    answers the refusal: `402 PAYMENT_DECLINED` with that `providerErrorCode`,
    the claim released, no `started` ticket kept;
  - no such intent: the start posts (`StripeStartRetakeNoEarlierIntent`);
  - a search error, more result pages, or a charged intent of the order with
    no attempt key: `502`, nothing posted, the claim kept,
    `errorCode: PAYMENT_START_OUTCOME_UNKNOWN` (WARN
    `StripeStartRetakeUnresolved`).
  Search is eventually consistent (indexed within about a minute), which is
  why it is used only a day after the first post. An attempt claimed before
  the instant was recorded is retaken exactly as first posted (no
  `metadata.mbStartKey`), so Stripe replays it.
- **A refused key.** A retake that Stripe answers with its `400` idempotency
  error (the key was first used with other parameters, for example a changed
  amount or a changed 3-D Secure decision) looks the attempt up at once and
  adopts its intent, else answers the `502` above; it never posts a new
  charge on that answer. The adopted intent answers by its state: money moved
  (`succeeded`, `processing`, `requires_capture`) is recorded once; a buyer
  step (`requires_action`, `requires_confirmation`, `requires_payment_method`
  with no last error) answers `started`; a refused post answers `402
  PAYMENT_DECLINED` and releases the claim.
- **A lost answer and the webhook.** `metadata.mbStartKey` lets the
  `payment_intent.succeeded` webhook of a create whose answer was lost bind
  to its claim (see the family rule); a PaymentIntent without the key waits
  for a retake.

## Event mapping

- Event names (`payment_intent.succeeded`, `customer.subscription.created`,
  `charge.dispute.created`, `payout.paid`, `account.updated`, ...) normalise
  into the event taxonomy.
- Stripe has no `customer.subscription.past_due` event: delinquency arrives
  as `customer.subscription.updated` with the delinquent status. `past_due`
  (a renewal failed, Stripe still retrying) normalises to
  `subscription.past_due`; `unpaid` (retries exhausted, the account's
  setting marks it unpaid) normalises to `subscription.payment_failed` (row
  `past_due`, `afterSubscriptionPaymentFailed`). Under the setting that
  cancels an exhausted subscription it arrives as a delete with `status:
  "canceled"`: `afterSubscriptionCanceled` runs and
  `afterSubscriptionPaymentFailed` does not.
- `invoice.payment_failed` moves the row to `past_due` and fires
  `afterInvoicePaymentFailed`. Its `resource.failureReason` is the refused
  payment's decline code (else the charge's failure code, the issuer outcome,
  or the invoice's finalisation error). The body names the payment only by
  id, so the receiver reads it first: up to API version 2024-04-10 through the
  invoice's `payment_intent` / `charge`; from `2025-03-31.basil` on through its
  InvoicePayment entries (an inline `invoice.payments` list, else ONE invoice
  retrieve expanding the payment's intent / charge under the event's
  `api_version`, the open attempt read first). A lookup that fails leaves
  `failureReason` absent and never fails the delivery.
- An update with `active`, `trialing` or another non-delinquent,
  non-terminal status normalises to `subscription.renewed`; an update of a
  subscription still `incomplete` (first payment not done) normalises to
  `unknown` and moves nothing.
- `invoice.payment_action_required` (a renewal waiting on the buyer,
  typically 3-D Secure) normalises to `invoice.payment_failed` with
  `resource.requiresAction: true` and `resource.hostedInvoiceUrl`. Every
  Stripe invoice resource carries `hostedInvoiceUrl` when Stripe sends one.
  Stripe may report the same attempt as `invoice.payment_failed` too, so a
  notifying hook keys on `resource.providerInvoiceId`.
- Only an update or delete whose object says `incomplete_expired` (never took
  its first payment) reaches `subscription.expired`; a subscription that ends
  arrives as `canceled`. `afterSubscriptionCanceled` fires on both terminals.

## One-time flow

- The start creates a PaymentIntent (`confirm: true` when a `pm_` is named).
  Stripe completes the intent itself after the browser step: no server-side
  complete exists, and a `PaymentAction` stage `complete` is not part of a
  Stripe flow. A card with no challenge is `success` in the start answer and
  its hooks run before the answer returns.
- **Resuming.** A start of an order whose PaymentIntent is still open (a
  challenge the buyer closed, an unconfirmed Payment Element intent) returns
  that intent read live (`pendingIntentReused: true`, its current
  `client_secret` and `next_action`) under the family rule; to pay it with
  another card the browser confirms it on its `client_secret`.
- **Saving a card outside a payment.** The card is tokenized in the browser
  and the resulting `pm_...` id is saved through the add route; the backend
  never sees the card. The start route never stores a card.
- **Saving while paying.** Under a stored-method opt-in, a `PaymentAction`
  stage `start` or `simple` sends `setup_future_usage: "off_session"`
  (confirmed and unconfirmed creates alike); once the payment succeeds Stripe
  attaches the card to the buyer's customer and sends
  `payment_method.attached`, which the webhook mirror stores for the user that
  customer belongs to (with the opt-in off the event is acknowledged and
  nothing is stored). `providerOptions.setup_future_usage` at any depth is
  refused `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`.

## Radar review (`honourRadarReview`, default on)

Stripe captures automatically, so a payment Radar places in review is already
`succeeded` with `outcome.type: "manual_review"` and an open review. With the
key on (any value except `false`) the family fraud-review hold applies:

| The charge's review | A read reports |
|---|---|
| none, `outcome.type` not `manual_review` | the PaymentIntent's own status |
| open; or `manual_review` with no review; or a review the read could not expand | `started`, providerStatus `FRAUD_REVIEW`, `nextAction: null` |
| closed `approved` | `success` |
| closed `refunded_as_fraud` or `refunded` | `failed`, `FRAUD_REJECTED`, `failureReason: review_rejected` (one neutral value) |
| closed `disputed`, `redacted` or another reason | held as open: an operator decides |

- Every PaymentIntent read (create, confirm, capture, cancel, get) expands the
  latest charge and its review. Only a would-be `success` changes.
- `payment_intent.succeeded` names the charge only by id, so the capture gate
  always reads the payment back before settling (one extra read per webhook,
  also with no review). Under review the capture is refused (`skipped`, nothing
  runs, the ticket records the hold).
- `review.opened` and `review.closed` are mapped and provisioned; a review
  event names only its payment, which the dispatcher reads live. `approved`
  settles once, also after a refused `payment_intent.succeeded` and also when
  a refresh or the sweeper read the approval first.
- On a rejected review the refund Stripe makes arrives as `refund.created`
  and runs no refund lifecycle (nothing was captured on the service's side).
  Stripe does not order a refund against `review.closed`: a refund that
  arrives while the ticket still reads `FRAUD_REVIEW` reads the payment live;
  a review still open, or approved but not recorded yet, HOLDS it (listed
  under `metadata.refundsAwaitingCapture`); the capture that settles the
  payment makes held refunds due again and runs them right after the capture
  lifecycle. Nothing is lost to a review that outlasts the retry budget.
- `honourRadarReview: false` restores the earlier behaviour call for call (no
  expansion, no read-back, review events neither mapped nor provisioned).

## 3-D Secure policy

Under SCA, Stripe and the card issuer decide 3-D Secure. By default the
service writes nothing about it. An entry may add one server-side rule: FORCE
3-D Secure at or above an amount; it can never skip a challenge Stripe or the
issuer asks for.

- `newCardThreeDSThreshold` applies to a new card (the Payment Element, or a
  fresh unattached `pm_`); `savedCardThreeDSMode: "threshold"` with
  `savedCardThreeDSThreshold` to a stored card attached to the charge's
  customer; `savedCardThreeDSMode: "verifyOnce"` forces every charge of a
  stored card until a charge on it is authenticated. A forced create carries
  `payment_method_options.card.request_three_d_secure` with
  `threeDSRequestLevel` (`any`, the default, or `challenge`), set at create
  and persisting to the browser confirm.
- Thresholds are inclusive and compared in the charge currency's minor units
  (with a threshold of `500`, `500.00` is forced, `499.99` is not). With
  `threeDSThresholdCurrency` set, a charge in another currency is forced.
  Below the threshold, and on an entry with none of the keys, the create
  request is unchanged and no payment method is read.
- A named `pm_` is classified (read from Stripe) only when the two thresholds
  disagree for that charge; a method attached to another customer, or a read
  that fails (`StripeThreeDSMethodUnread`), is forced. Forcing needs no
  ownership proof and applies on every start seam.
- **Fail closed.** A threshold that is not 0 or positive reads as `0`; a
  `threshold` mode without threshold, or an unknown mode, reads as threshold
  `0` (never `verifyOnce`); a `savedCardThreeDSThreshold` beside `verifyOnce`
  is ignored; a threshold with no mode is threshold mode; an unknown request
  level reads `any`; a currency that is not three letters matches no charge,
  so every thresholded charge is forced. Each logs
  `StripeThreeDSConfigInvalid` and warns at design time
  `PAYMENT_PROVIDER_THREE_DS_CONFIG_INVALID`.
- **Caller keys.** `providerOptions.payment_method_options.card.request_three_d_secure`
  (or `moto`) is refused `400`. Stripe's form encoding turns bracketed key
  names into parameters, so every `providerOptions` key at any depth is
  checked for structure first: a key containing `[` or `]`, a key outside
  printable ASCII, and `__proto__` / `constructor` / `prototype` are refused
  `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`. Denied names
  (`request_three_d_secure`, `moto`, capture mode, amount, payment source,
  money routing) match case-insensitively and inside arrays. A bracketed key
  in the request's own `metadata` is dropped (named in a warn).
- A forced charge answers `started` with `paymentStatus: "requires_action"`
  and `nextAction.requiresAction: true`.
- **verifyOnce.** A stored card is marked verified (family rule) only when the
  report that claims the payment's capture lifecycle reads the PaymentIntent
  live and finds it succeeded,
  `latest_charge.payment_method_details.card.three_d_secure.result` exactly
  `authenticated`, and `latest_charge.payment_method` the recorded card
  (`metadata.threeDSVerifyMethod`). `attempt_acknowledged`, `exempted`,
  `failed`, no 3-D Secure, another card, an amount-gate refusal, a Radar hold
  (marked when the approval settles it), a replay mark nothing. Only a start
  that proves the caller owns the stored row (the start route, a
  `PaymentAction` start / simple) is relaxed; the thin shims and a
  mixed-brand arm always force. A card added from the account page is a plain
  attach with no authentication, so its first charge verifies it.
- **Liability.** A verified card only stops being forced; Stripe may still
  challenge. A later charge completed without 3-D Secure carries no liability
  shift: a fraud chargeback on it is the merchant's.

## Off-session charging (`savedCardOffSession`)

- Default `never`: no charge carries `off_session` and every saved-card charge
  is on-session.
- With `verified`, a charge is created `off_session: true`, `confirm: true`,
  without `use_stripe_sdk`, `return_url` or `setup_future_usage`, only when
  ALL hold: the entry also sets `savedCardThreeDSMode: "verifyOnce"`; the
  charge comes from a `PaymentAction` stage `start` or `simple` on a checkout
  order object; that action is declared `buyerAbsent: true` in the blueprint
  (never readable from a request); the card is a stored `pm_` whose proven
  row is `threeDSVerified`; the card is proven to belong to the paying user;
  and no threshold forces the charge.
- The paying user: for a scheduled or system run (cron, internal call, a
  Kafka consumer declared `loginRequired: false`, recognised from the
  transport the API was built for, never from a header or body) it is the
  ORDER OWNER (the `isOwnerField` column), proven through the identity
  owner's machine reads, which needs an identity owner and an owner column;
  for an HTTP call it is the forwarded bearer token's user; an anonymous call
  proves no card and stays on-session.
- Never off-session: an action without `buyerAbsent`, the start route, the
  thin shims, an unverified card, a fresh token, a typed card, a card the
  caller does not own (`403`). `providerOptions.off_session` stays refused
  `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`; a body `buyerAbsent` or
  `offSessionCharge` is ignored.
- The declaration is trusted: any call with the buyer's token through such an
  API is charged off-session, so `buyerAbsent` belongs only on an API the
  buyer does not call while paying (cron, internal, assistant-only), never on
  a checkout, including a one-click purchase.
- An off-session (merchant-initiated) charge carries no liability shift, and
  card networks allow it only while the buyer is absent under a
  stored-credential agreement. Design-time warnings:
  `PAYMENT_PROVIDER_OFF_SESSION_ENABLED` (whenever the key is `verified`),
  `PAYMENT_PROVIDER_OFF_SESSION_NO_BUYER_ABSENT_ACTION`, and
  `PAYMENT_ACTION_BUYER_ABSENT_INERT` (the action's provider is not Stripe; its
  entry does not set `verified` in the blueprint; its stage is `complete`,
  `refresh` or `callback`; its order is a marketplace order with a seller
  binding; no checkout order object is behind it; or the order is bound to
  another brand).
- An issuer that still wants authentication makes Stripe decline with `402`
  `authentication_required`, a definite refusal: the claim is released, no
  ticket is recorded, and the action answers `402 PAYMENT_DECLINED` with
  `providerErrorCode: "authentication_required"`. There is no automatic
  on-session fallback and no retry limit; do not retry such a decline through
  the action (networks count declined merchant-initiated retries). The buyer
  pays on-session instead.
- Each off-session charge logs `StripeOffSessionCharge` (`providerName`,
  `orderId`, `amount`, `currency`, `retake`; no card data, no `pm_`, no
  customer id). An unreadable value reads `never` and logs
  `StripeOffSessionConfigInvalid`.
- There is no Stripe recharge scheduler: use a Stripe subscription for
  scheduled recurring money.

## Subscriptions and 3-D Secure

The subscription is created with `payment_behavior: "allow_incomplete"` and
the first invoice expanded; Stripe charges the saved card at once:

| First payment | Subscribe answer | Row | Then |
|---|---|---|---|
| succeeds | `statusLiteral: "active"`, no `nextAction` | `active` | renewals |
| needs 3-D Secure | `statusLiteral: "past_due"`, `nextAction.requiresAction: true`, `paymentStatus: "requires_action"` | `past_due` | the browser confirms with `nextAction.clientSecret`; `invoice.paid` -> `active` |
| declined | as above, `paymentStatus: "requires_payment_method"` | `past_due` | confirm with another card and the same secret |
| never finished | - | `past_due` | Stripe expires it after 23 hours -> `expired` |

- `nextAction` (`requiresAction`, `clientSecret`, `paymentStatus` (`null` on
  API 2025-03-31 and later), `hostedInvoiceUrl`) exists only on the subscribe
  answer, never on the row, the event row or a hook resource.
- Stripe's `incomplete` reads `past_due`, never an entitled state; only
  `invoice.paid` moves it to `active`.
- A renewal that needs authentication follows the
  `invoice.payment_action_required` rule above: send the buyer
  `hostedInvoiceUrl`; paying there sends `invoice.paid`.

## Marketplace (Connect)

- Every marketplace call runs on the platform key without a
  `Stripe-Account` header, except a payout whose `destinationAccountId`
  starts with `acct_`, which runs under that account.
- Connected account: type `express` by default (`metadata.connectType`:
  `express`, `custom`, `standard`; match the account type your platform
  agreement covers), `metadata.businessType` default `individual`; a 2-letter
  ISO `country` is required. An update forwards `metadata._stripe` fields.
- KYC onboarding mints an `account_onboarding` link (`{ url, expiresAt }`).
  It needs `kycReturnUrl` (or a per-call `returnUrl`) or it is refused
  before Stripe is called; `kycRefreshUrl` falls back to it (the same URL for
  both is accepted).
- Transfers keep `transferGroup`. A payout may select a non-default external
  account (`metadata.destinationBankAccountId`) and `metadata.method`
  (`standard` / `instant`). Payout status mapping: `pending -> scheduled`,
  `in_transit`, `paid`, `canceled -> failed`, `failed`, `returned`.

## Disputes

- Fetch normalises status to `warning_needs_response`, `under_review`, `won`,
  `lost` or `accepted`.
- Evidence submission takes `evidence.fields`; `evidence.fields._submit:
  false` stages without finalising (the default submits).
- Accepting is irreversible (Stripe closes the dispute and applies the
  chargeback); the answer is forced to `statusLiteral: 'accepted'` because
  Stripe reports `lost` after close.

## Caller provider options

The keys a caller may put in `providerOptions` when a Stripe payment intent
is created. Anything else is refused before Stripe is called:

| Kind | Keys | Answer |
|---|---|---|
| provider extras (accepted) | `description`, `metadata`, `statement_descriptor`, `statement_descriptor_suffix`, `receipt_email`, `payment_method_types`, `payment_method_options`, `payment_method_configuration`, `automatic_payment_methods`, `confirm`, `error_on_requires_action`, `use_stripe_sdk`, `shipping`, `mandate_data`, `radar_options`, `mockScenario` | sent to Stripe (containers are scanned at every depth for the denied names above) |
| framework-owned (accepted, overwritten) | `amount`, `currency`, `return_url`, `capture_method` | the service's own value wins |
| money routing | `transfer_data`, `application_fee_amount`, `application_fee`, `on_behalf_of`, `transfer_group`, `destination` | `400 PAYMENT_ROUTING_FIELD_FORBIDDEN` |
| any other key (a hosted-checkout `locale`, `customer`, `payment_method`, `off_session`, `setup_future_usage`, ...) | | `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED` |

A blueprint that fixes the options itself (the `transform` or `defaultValue`
of a `providerOptions` request parameter on a start-stage `PaymentAction`'s
API) is checked against this list at validation: a refused key is the error
[`PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`](../../best-practices/validator-codes/payment-provider-option-not-allowed.md),
because the route would refuse every payment it starts.

## Refusal codes

A card Stripe declines answers `402 PAYMENT_DECLINED`; a request refusal
keeps Stripe's own `4xx` with `PAYMENT_PROVIDER_REQUEST_REJECTED`.
`providerErrorCode` is Stripe's `decline_code` when sent, else its `code`;
never its `message` (it names live ids).

| Stripe code | `reason` |
|---|---|
| `incorrect_number`, `invalid_number` | `card_number_invalid` |
| `expired_card` | `card_expired` |
| `invalid_expiry_month`, `invalid_expiry_year` | `card_expiry_invalid` |
| `incorrect_cvc`, `invalid_cvc` | `card_cvc_invalid` |
| `card_not_supported`, `currency_not_supported` | `card_not_supported` |

Any other code (`insufficient_funds`, `card_declined`, `do_not_honor`) has no
`reason`. The decline codes Stripe asks merchants not to reveal (`fraudulent`,
`lost_card`, `stolen_card`, `pickup_card`, `merchant_blacklist`,
`restricted_card`) read `providerErrorCode: "generic_decline"` with no
`reason` on every client surface; the real code is only on the operator's
log line.

## Mock behaviour a compiler's Stripe mock honours

- The idempotency key on intent create and refund create behaves as at
  Stripe: same key and parameters replay the first answer (a stored decline
  included), other parameters are a `400` idempotency error, a concurrent
  same-key request is a `409`, keys expire after 24 hours; intent search on
  metadata clauses is answered; a second confirm of a succeeded intent is
  refused (`400 payment_intent_unexpected_state`).
- The read half of the provisioning sweeps (price and product lists, paged,
  honouring `active`, `type: "recurring"`, product expansion; webhook endpoint
  list / create / delete / update) is answered. Both sweeps are
  search-before-create, so a read that throws creates nothing at all (leaving
  every `providerPlanId` null). A created endpoint returns its secret once.
- Scenarios: `fraud_review` (held until resolved), `fraud_review_clears`
  (review on create and first read, approved on the second),
  `requires_action` (stays), `requires_action_completes` (the next read finds
  the intent succeeded). A forced 3-D Secure create answers `requires_action`
  and its charge reports `three_d_secure.result: "authenticated"` once the next
  read settles it. An off-session create succeeds, unless
  `authentication_required`, `requires_action` or
  `requires_action_completes` turns it into the `402` refusal.

## Owed before production

Measure a merchant-initiated charge in Stripe test mode on a verified card
Stripe always asks to authenticate (expect `402 authentication_required`) and
on a card set up for off-session use (expect success), and confirm a create
without `use_stripe_sdk` / `return_url` is accepted.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
