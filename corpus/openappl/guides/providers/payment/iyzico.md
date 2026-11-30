---
title: "Payment providers: iyzico"
---

# iyzico

The iyzico rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

A Turkish-market processor: one-time, subscriptions, saved cards, refunds and
marketplace (sub-merchants). Its rules below include the facts found on real
accounts; "not measured" marks behaviour modelled from the provider's
documentation and the mock but not yet observed on a live account.

## Account facts a compiler cannot read

These are properties of the merchant account; no blueprint key changes them,
and they must be confirmed with the provider in writing before go-live:

- **Marketplace product active?** A marketplace account refuses every basket
  item that names no sub-merchant and cannot run the provider's subscription
  module.
- **Non-3DS charges allowed?** Needed for `savedCardThreeDSMode`, for a direct
  card below `newCardThreeDSThreshold` and for every tokenized recharge;
  without it the provider refuses those charges.
- **Webhook signature V3 enabled?** The service accepts only
  `X-IYZ-SIGNATURE-V3`; until it is on every real webhook is refused `401
  SIGNATURE_INVALID`.
- **Automatic item approval off?** Needed only with `settlementRelease`: with
  it on the provider releases the seller's share itself and no hold applies.

## Capabilities

`supportsProration`, `supportsApplePayGooglePay`, `supportsConnectedKYC`,
`supportsDefaultCard`, `isMerchantOfRecord` false; everything else true;
`subscriptionSemantics: "hosted"` (or tokenized by configuration);
`webhookStyle: "hmac"`.

- `supportsDisputes: true` routes dispute calls to the adapter, which answers
  HTTP `501` directing callers to the merchant dashboard (a runtime answer,
  not a design-time refusal). `CHARGEBACK_NOTIFICATION` has no documented V3
  webhook format, so the webhook refuses it and no chargeback reaches the
  dispute lifecycle (and so no dispute resets a card's verified mark; the
  operator reset route is the way).
- A payout cannot be read per payout (payouts surface by webhook); KYC
  sessions are a throwing stub.
- Refund reasons are sent in the provider's vocabulary: `duplicate ->
  double_payment`, `fraudulent -> fraud`, `requested_by_customer ->
  buyer_request`, `other -> other`; no reason sends none.

## Webhook verification and events

- The `X-IYZ-SIGNATURE-V3` HMAC is verified with `secretKey`. The event type
  (`iyziEventType`, with an optional status discriminator) maps to normalised
  events, for example `THREE_DS_AUTH:SUCCESS -> payment.captured`.
- A saved-card or direct-card 3-D Secure payment sends `THREE_DS_CALLBACK`
  (the bank's callback, before the auth) and then `THREE_DS_AUTH:SUCCESS`.
  `THREE_DS_CALLBACK` verifies and is stored as `payment.threeds_callback`,
  `skipped` as informational; `CALLBACK_THREEDS` and failure reports move no
  ticket and fire no lifecycle. The direct event id is
  `iyz-v3:direct:<iyziEventType>:<paymentId>:<paymentConversationId>:<status>`,
  where `paymentConversationId` is the start's attempt key.
- `THREE_DS_AUTH` after a 3-D Secure return already settled the payment is
  stored `skipped` naming the return's `3ds-return-<paymentId>-success` event
  (a failed return is `3ds-return-<paymentId>-failed`, so it never absorbs a
  capture); when the webhook is first, the return's own event is the one
  stored `skipped`. The same holds for a payment the Checkout Form return
  settled. Exception: a webhook keyed by the numeric paymentId that arrives
  before the first Checkout Form return reaches no ticket (the ticket still
  carries the form token), runs no hook, and the return is dispatched as
  usual.
- `CHECKOUT_FORM_AUTH` (the hosted form's webhook) maps to `payment.captured`
  (`SUCCESS`) or `payment.failed` (`FAILURE`) and is keyed by the form
  `token`. It never runs the lifecycle itself: the service settles through the
  checkout return's own logic (read the form detail by token, capture amount
  check, swap the ticket from the token to the numeric paymentId, write and
  dispatch the same `cf-return-<token>` event). Whichever of return and
  webhook arrives first settles; the other writes nothing. A webhook that
  arrives before the form detail shows the outcome fails its dispatch and is
  retried by the replay worker; a webhook for a form no ticket owns writes
  nothing.
- The saved-card payment webhooks (`API_AUTH`, `THREE_DS_AUTH`) name the order
  by `paymentConversationId`. A capture webhook of a `/payment/auth` whose
  answer was lost binds to the claim (family rule) only when the key is
  exactly the claim's, on a claim stamped with the same entry that recorded
  its charge figures.
- `CONTRACT_APPROVED` and `SUBMERCHANT_UPDATE` have no documented V3 format
  and are refused (`401`).
- **One webhook URL per account.** The merchant account takes one URL. When
  several services carry the same entry (each has a checkout, subscription or
  marketplace block bound to it), only the webhook owner receives
  notifications: the entry's `webhookOwnerService` (a field of the ENTRY,
  beside `name` and `provider`; inside `configuration[]` it is not read and
  is reported as an unknown key), else the first carrier in project order. The
  owner verifies each event and relays the other services' events over the
  inter-service channel (`POST /v1/payments/webhook-relay/<providerName>`); a
  relay not from the owner's verified machine identity is refused `403
  WEBHOOK_RELAY_NOT_OWNER`. The owner relays BEFORE recording: when a carrier
  does not accept, it answers the provider `500` and records nothing, so the
  redelivery relays again (a carrier that already accepted answers
  `duplicate`; every carrier is tried on every attempt). An event whose carrier
  stays down past the provider's redelivery window (not documented, not
  measured) is lost; the returns and refreshes still settle payments the buyer
  comes back to. A subscription or invoice event that arrives before its row
  exists is relayed to no one. Design-time warnings:
  `PAYMENT_WEBHOOK_OWNER_UNDECLARED`, `PAYMENT_WEBHOOK_OWNER_NOT_A_CARRIER`.
  Watch `payment_webhook_relay_total{direction="sent",outcome="failed"}` and
  `PaymentWebhookRelayFailed`. A compiler that does not implement the relay
  must not let a shared entry span carriers it cannot relay to.
- A webhook URL that reaches a frontend instead of the service is answered
  `200` with HTML, so the provider believes it delivered: an unsigned `POST`
  to the right URL must answer `401 SIGNATURE_INVALID`.
- The subscription module publishes exactly two events,
  `subscription.order.success` and `subscription.order.failure` (`invoice.paid`
  / `invoice.payment_failed`; the dotted spelling is normalised). A failed
  renewal fires `afterInvoicePaymentFailed` (a NormalizedInvoice), never
  `afterSubscriptionPaymentFailed`. There is no cancel or expiry webhook:
  `EXPIRED` is a status read only by a refresh, so `subscription.expired`
  never arrives by webhook.

## Card payments: two shapes, both completed by the service

| | No saved card (hosted Checkout Form) | Saved card (`paymentMethodId`, 3-D Secure) |
|---|---|---|
| Start answer | `requires_redirect: true`, `redirectToUrl` = the payment page, `next_action.paymentPageUrl` | `requires_redirect: false`, `redirectToUrl: null`, `next_action.threeDSHtmlContent` (base64 HTML) |
| Frontend | navigate to `redirectToUrl` | decode and render the HTML (it auto-submits to the bank); never navigate to its form `action` |
| The provider POSTs to | `POST /v1/payments/checkout-return/<providerName>` | `POST /v1/payments/threeds-return/<providerName>` |
| The service then | reads the form detail by token, swaps the ticket to the numeric paymentId | calls `3dsecure/auth` (with the callback's `conversationData`) when the bank reports `mdStatus=1`; otherwise, or when the auth is refused, settles `failed` (a refused auth whose detail read fails stays `started`: money may have moved) |
| Lifecycle | `cf-return-<token>` event, dispatched before the redirect | `3ds-return-<paymentId>-success` / `-failed`, dispatched before the redirect |
| Buyer lands on | `303` to the start's `return_url` with `orderId` and `status` | the same |
| Provider unreachable on return | the buyer still gets the `303` with `status=started`, nothing written, `PaymentReturnUnsettled` error log; the webhook or a refresh settles (a re-posted form after settlement is found through `metadata.checkoutFormSwap`; a token no ticket resolves while the provider cannot be read is `404`) | the same: an unanswered `3dsecure/auth` is unknown, never `failed` (a detail read showing a capture settles `success`) |
| No `return_url` | a JSON confirmation | the same |

- A third shape, a saved card charged without 3-D Secure, exists only under
  `savedCardThreeDSMode` (below).
- No "complete" Business API is authored for either shape.
- Every callback URL (both returns, the subscription form return) is derived
  by the service from its own public URL (including the gateway prefix, else
  the bank's POST reaches the frontend); a caller cannot set them, and a
  service with no public URL configured refuses the start `400` before the
  provider is called. A start may omit `return_url`, but the buyer then ends on
  the JSON confirmation.
- The 3-D Secure return route is session-less. It accepts a callback only
  when the posted `paymentId` resolves a ticket of this service stamped with
  that provider AND the posted `conversationId` equals the attempt's key;
  anything else is `404` and nothing is called. The outcome never comes from
  the POST body: the `3dsecure/auth` answer or a server-side detail read
  settles. A ticket no longer `started` is a replay: nothing called or
  written, the same redirect. A miss answers `404` with one minimal HTML page
  (the caller is a browser), telling the buyer to return to the store. The
  routes are mounted only when an iyzico entry exists.
- **A buyer who never comes back** after paying on the hosted form is settled
  from `CHECKOUT_FORM_AUTH` exactly as the return would have (once; a later
  return redirects and runs nothing). Without the webhook such a payment is
  recorded only by a refresh. There is no scheduled sweep of `started` forms,
  except the one read of a retired form (below).

## The buyer cancels the 3-D Secure challenge

The cancel callback carries `status=failure`, `conversationId` and `mdStatus`
but NO `paymentId` (seen in production; the exact live field list is not
measured). The route:

- resolves the ticket by the `conversationId` alone, which must be the
  ticket's own attempt key on a ticket stamped with this provider and naming a
  3-D Secure payment; the orderId is read out of the key and the key compared
  in full, so a guessed value resolves nothing and learns no `returnUrl`; a
  ticket without an attempt key is never resolved this way (no match is the
  same HTML `404`);
- never calls `3dsecure/auth`, whatever the body claims;
- reads the payment detail and settles `failed` (`paymentStatus:
  THREEDS_NOT_AUTHENTICATED`, `afterPaymentFailed`) when the provider reads it
  failed, cancelled or still `INIT_THREEDS`; the buyer gets `status=failed`
  and can pay again at once;
- writes nothing when the detail cannot be read, reads `SUCCESS` or a review
  hold, or records an authenticated bank answer (`CALLBACK_THREEDS` with
  `mdStatus` 1): the buyer gets `status=started` (WARN
  `PaymentThreeDsCancelLeftOpen`).

A 3-D Secure payment at `INIT_THREEDS` or `CALLBACK_THREEDS` whose `mdStatus`
is anything but `1` can never be authorised, so every payment read (refresh,
start, return, Checkout Form detail) reads it `failed`
(`THREEDS_NOT_AUTHENTICATED`). `INIT_THREEDS` with no `mdStatus` stays
`started`. A form with no `paymentStatus` (the provider refuses the detail of
a form nobody paid on) stays open. Whether the same form token can be paid
again after a refused 3-D Secure step is not measured.

## Fraud check (`fraudStatus`)

The provider reports `fraudStatus` on every payment answer: `1` approved, `0`
held for manual review, `-1` rejected. A payment under review can read
`paymentStatus: SUCCESS`, so `paymentStatus` alone never settles; `1` or no
`fraudStatus` keeps the mapping by `paymentStatus` (an answer without the
field reads approved; measure before production).

| Read | `fraudStatus: 0` | `fraudStatus: -1` |
|---|---|---|
| `/payment/auth` (saved card without 3-D Secure) | start answers `started`, no `next_action` | refused `422`, `providerErrorCode: FRAUD_REJECTED`, no ticket |
| `/payment/3dsecure/auth` (3-D Secure return) | ticket stays `started` | the refusal, then the detail read settles `failed` |
| `/payment/detail` (refresh, later start, webhook re-read) | `started` | `failed` |
| hosted form detail (return, form webhook) | `started` | `failed` |

The family fraud-review hold applies. In addition: the 3-D Secure return writes
only `paymentStatus: FRAUD_REVIEW`, dispatches nothing and answers `303` with
`status=started`; an `API_AUTH` / `THREE_DS_AUTH` notification reports
`SUCCESS` without the verdict or an amount, so the capture gate's read-back
refuses it (`PaymentCaptureNotConfirmed`); a later start answers `409
PAYMENT_START_INTENT_PENDING`. A review is resolved by a refresh after the
provider ended it: the review sweeper, the buyer's own refresh
(`PATCH /v1/<order>paymentstatusrefresh/:orderId`: login and the order's owner
column, another buyer's order is `404`, only a `started` payment is read,
rate-limited per order 6 a minute with a burst of 3 and per buyer 30 a minute,
`429 TOO_MANY_REQUESTS` with `retryAfterSeconds`; it answers the status
fields plus `refreshed`, never the provider's answer), or an operator's
refresh. Approval records `sync-<orderId>-<paymentId>-success` and runs the
capture lifecycle once; a notification refused during the review cannot
swallow it. Which notification the provider sends when a review ends is not
documented: do not rely on a webhook for it.

## Saved cards

- The provider has no browser tokenizer. A card is saved through
  `POST /v1/payment-methods/add` with `cardInfo` (`cardNumber`,
  `expireMonth`, `expireYear`, `cardHolderName`; a top-level `cardHolderName`
  is read only when `cardInfo` carries none). The provider's card storage
  takes no CVC; only the answered token and display descriptors are
  persisted, never the number. The card storage does not check expiry (it
  stores an `11/2020` card), which is why the add route's expiry rule exists.
- All of a buyer's cards are filed under ONE `cardUserKey`, minted by the
  provider on the buyer's first save and stored on the buyer's payment-customer
  mapping (`cardStorageKey`) only by the service's machine-only write, set
  once; the buyer's own payment-customer routes do not accept it. The first
  save sends the session email (never one from the body); none is `400
  PAYMENT_BUYER_EMAIL_REQUIRED`. Later saves send the stored key; a
  `paymentMethodId` under another key is `400 PAYMENT_METHOD_KEY_MISMATCH`.
  Two first saves at the same moment keep one key: the other re-files its card
  under it and deletes its own; a token attach that loses the race answers
  `409 PAYMENT_METHOD_SAVE_RACED`.
- The stored id is `<cardUserKey>:<cardToken>`, one opaque string. Use is
  decided from the buyer's stored key, never from the id: the row's customer
  must be the caller's mapping, the id's `cardUserKey` must EQUAL the stored
  key, and the card must be listed at the provider under that key (`403
  PAYMENT_METHOD_NOT_OWNED` on a start, `404` on delete / default). A card in
  the older bare-token format is refused on a start `400
  PAYMENT_METHOD_ID_INVALID` (save again); deleting it removes the row without
  a provider call. Stored descriptors: `brand`, `last4`, `bin`, `type`,
  `issuer`, `label`.

Card refusal codes (an HTTP 200 `status: "failure"` answer is `422`; a
provider `4xx` keeps its status; both `PAYMENT_PROVIDER_REQUEST_REJECTED`;
`providerErrorCode` is the provider's `errorCode`, never its `errorMessage`,
which can quote card or buyer fragments):

| `errorCode` | `reason` |
|---|---|
| `12`, `10215`; `1401` (card storage, measured live) | `card_number_invalid` |
| `13`, `14`, `10229` | `card_expiry_invalid` |
| `10054` | `card_expired` |
| `15`, `10084` | `card_cvc_invalid` |
| `16`, `19` | `card_holder_name_invalid` |
| `10233`, `10221`, `10235`, `10213` | `card_not_supported` |

Any other code (a decline such as `10051`) has no `reason`. Other measured
codes: `5077` (sub-merchant key mandatory on a marketplace account), `5068`
(settlement refused for a sub-merchant with no IBAN), `5087` (no such payment,
on a detail read), `2005` (an IBAN refusal on a sub-merchant update),
`1000` to `1009` (authentication).

## Charging a saved card without 3-D Secure (`savedCardThreeDSMode`)

By default every saved-card start goes through 3-D Secure. Only an account
the provider allows to take non-3DS charges may use a model:

- **`verifyOnce`.** The first charge on a newly saved card goes through 3-D
  Secure (`IyzicoThreeDSVerificationCharge`); later charges on a verified card
  skip it with NO amount limit. A card is marked verified (family rule) only
  when the 3-D Secure return's OWN `3dsecure/auth` (bank `mdStatus` 1, inside
  the auth cutoff) answered the capture and the ticket reads `success` past
  the capture amount gate. Never marked: a success proved only by a detail read
  after a lost auth answer, by a callback with no auth of its own, by the
  webhook, a refresh or the backstop; a declined, fraud-held or rejected
  payment; `amount_mismatch`, `captured_after_cancel`; a card saved by a
  synchronous non-3DS payment; a card that was not filed. The row that counts
  is the one the start's ownership proof proved. A card saved before the mark
  existed stays unverified until a charge on it passes 3-D Secure at the
  return.
- **`threshold`.** A saved-card charge below `savedCardThreeDSThreshold`
  skips 3-D Secure; at or above it goes through (`IyzicoNonThreeDSCapExceeded`).
  `0` means always.
- **Fail closed.** Any other mode, or a threshold mode without a readable
  threshold, is always 3-D Secure (`IyzicoThreeDSConfigInvalid`). An `auto`
  fallback on a "3-D Secure required" refusal is not implemented (the
  provider has not named that code).
- **Retired keys.** `threeDSMode` and `nonThreeDSMaxAmount` are no longer
  read; an entry with `threeDSMode: never` charges every saved card through
  3-D Secure until `savedCardThreeDSMode` is set. Design-time warning
  `PAYMENT_PROVIDER_THREE_DS_KEYS_RETIRED` (note: a charge AT the threshold now
  goes through 3-D Secure; the old cap itself was charged without it).
- A non-3DS start calls `/payment/auth` with the stored `cardUserKey` +
  `cardToken`, the same buyer, address and basket blocks, no `callbackUrl`,
  and is synchronous: `success` settles at once (capture amount gate
  applies, `statusLiteral: "success"`, no `next_action`); `failure` is `422`
  with the provider's code, no ticket, no event, the order startable again;
  `fraudStatus -1` the same with `FRAUD_REJECTED`; `fraudStatus 0` not
  settled (`started`, `FRAUD_REVIEW`).
- **Who decides.** Only server configuration and, for `verifyOnce`, the
  proven row's machine-written mark, passed on typed fields a request cannot
  reach. `providerOptions` `threeDSMode`, `threeDS`, `forceThreeDS`,
  `cardUserKey`, `cardToken`, `paymentCard` are refused `400
  PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`.
- **Which starts may skip.** Only starts that prove ownership of the saved
  card first: the start route (marketplace orders included) and a
  `PaymentAction` start / simple on a checkout order object (also when the
  action names the iyzico entry on an order bound to another brand). A
  `PaymentAction` with no checkout order behind it keeps 3-D Secure.
- **A lost answer is never charged twice.** The provider does not deduplicate
  on `conversationId`. The start that takes a stale claim over first reads the
  detail by `paymentConversationId`: `SUCCESS` is adopted
  (`IyzicoNonThreeDSRetakeAdopted`), nothing posted; `errorCode 5087` (no such
  payment, whatever the locale's sentence) or an earlier decline lets the new
  charge go; anything else is `502 PAYMENT_START_OUTCOME_UNKNOWN`
  (`IyzicoNonThreeDSRetakeUnresolved`). Each call is aborted at its budget, so
  a charge cannot still be in flight when a later start takes its claim.
- Every non-3DS charge logs `IyzicoNonThreeDSCharge` (provider, `orderId`,
  amount, currency, `initiatedBy`; never card data).
- **Merchant-initiated charges** (`initiatedBy: "merchant"`, no shopper)
  complete without the shopper when the model skips 3-D Secure for them, and
  are otherwise NEVER sent to 3-D Secure: settled `failed` with
  `RECHARGE_REQUIRES_3DS_VERIFIED_CARD`, nothing posted
  (`IyzicoMerchantInitiatedChargeNeedsThreeDS`).
- **Liability.** Without 3-D Secure a fraudulent charge is the merchant's
  chargeback, and anything that can start a payment (a session, a stolen
  session, an assistant's tool call) charges the card without the cardholder
  confirming. The validator warns on every `verifyOnce` entry, every threshold
  above 0 and every `never` entry (`PAYMENT_PROVIDER_THREE_DS_DISABLED`).
- A compiler that does not implement the models keeps 3-D Secure.

## New cards on the hosted form (`newCardThreeDSThreshold`)

The card never reaches the service on the hosted form, so the service cannot
skip 3-D Secure per payment; it can only force it. At or above the threshold
the form is opened with `forceThreeDS: 1` (`IyzicoNewCardThreeDSForced`; the
field is in the provider's SDK request models but not its public reference,
so its effect must be measured before production). Below it, or unset, nothing
is sent and the form follows the account's own setting: "no 3-D Secure below
the threshold" cannot be promised for a new card. A caller can never send
`forceThreeDS`. For per-payment control, save the card first and charge it
under `savedCardThreeDSMode`.

## A card entered on the app's own frontend (`directCardEntry`)

- Off by default. With it on, the app's frontend takes the card, the start
  sends it to the service and the service sends it to the provider. The card
  passes through the frontend and the service in transit, so the PCI DSS scope
  grows from the hosted-page scope to that of a merchant handling card data.
- The start carries `paymentUserParams.cardInfo` (closed schema: exactly
  `cardHolderName`, `cardNumber`, `expireMonth`, `expireYear` (2 or 4
  digits), `cvc`; strings, month and year may be integers) and optionally
  `paymentUserParams.saveCard`. Without `cardInfo` the start is the hosted
  form, the same request bytes as before. A `PaymentAction` start takes them
  as declared request parameters (`cardInfo` Object and `saveCard` Boolean at
  the root of the parameter blob, or one `paymentUserParams` Object); declare
  one shape, not both (a declared flat `saveCard` that binds `false` hides a
  nested `true`). Undeclared parameters are silently dropped and the buyer is
  sent to the hosted form; guard on the API that a call carrying a card also
  carries `return_url`. The thin action shims refuse a card.
- Refusals, before any provider call: `cardInfo` with a saved
  `paymentMethodId` is `400 PAYMENT_CARD_WITH_SAVED_METHOD`; a card at the
  body root is `400 PAYMENT_CARD_INVALID`; a save asked in another shape is
  refused, never dropped (`saveCard: true` at the body root; a save flag under
  another name beside `cardInfo`: `storeCard`, `registerCard`, `save_card`,
  `rememberCard`, `keepCard`, `savePaymentMethod`, `storePaymentMethod`, any
  casing or separator; `saveCard: true` with no `cardInfo`), each `400
  PAYMENT_CARD_INVALID`. `saveCard: false` or `null` equals leaving it out; a
  misnamed flag without `cardInfo` is not read; `storeMethod` is a different
  field. The card is validated first (12 to 19 digits passing Luhn, an expiry
  that has not ended, a 3- or 4-digit `cvc`, a holder name); every refusal is
  a typed `400` naming the field, never its value.
  `PAYMENT_DIRECT_CARD_NOT_ENABLED` wins over all of these on an entry that
  takes no card.
- 3-D Secure is fail closed: at or above `newCardThreeDSThreshold`, OR with no
  threshold set, the start is a 3-D Secure initialize with the card (the same
  step as a saved card); only below a set threshold is it a synchronous
  `/payment/auth` (`success` at once, or a decline `422` with the provider's
  code and mapped `reason`), which needs the account's non-3DS permission and
  loses the liability shift. (On the hosted form an unset threshold means
  "never forced"; for a direct card it means "always".)
- **Saving.** `saveCard: true` sends `registerCard: 1` and the buyer's own
  `cardUserKey` when they have one (read from their mapping, never the
  request); a buyer with none needs an email (session or
  `metadata.buyer.email`) or `400 PAYMENT_BUYER_EMAIL_REQUIRED`. Without an
  identity owner (wallet) `saveCard: true` is `400
  PAYMENT_CARD_SAVE_NOT_SUPPORTED`. Once the payment settles `success` the
  registered `<cardUserKey>:<cardToken>` is filed in the ticket owner's
  wallet: a synchronous payment files in the start, a 3-D Secure payment at
  the return from the `3dsecure/auth` answer, once; a declined, refused,
  cancelled or reviewed payment saves nothing. Under `verifyOnce` a card saved
  by a 3-D Secure payment is marked verified right after it is filed (its first
  saved-card charge skips 3-D Secure); one saved by a synchronous payment is
  not. Logs: `IyzicoDirectCardPayment` (with `saveCard`), `DirectCardSaveFiled`,
  `DirectCardSaveRefused`, `DirectCardSaveRaced`, `DirectCardSaveNotKept`.
- **What never holds the card.** Number, expiry, code and holder name ride the
  one provider request only: never the ticket or metadata (the method is
  recorded as `startMethodRef: "new-card"`), the resume step, an event row, a
  log line, an error message or `actionFailures` (a refusal quoting the card is
  scrubbed), the idempotency key, a retake (which never re-sends a card it did
  not receive in that request), the start answer, a lifecycle event or the
  mock's state (BIN and last four only). The start route logs no body; a
  Business API's request log redacts every card field of a `cardInfo` that
  carries a number or a code.
- A start with a new card never resumes an open step. Velocity limits against
  card testing are not part of this feature.
- Not measured: where the provider answers the registered pair (modelled: the
  `/payment/auth` and `3dsecure/auth` answers, never the initialize answer);
  whether a card is registered on a payment held for review; whether a detail
  read carries the pair (a return whose auth answer was lost settles from the
  detail and files no card).

## Saving the card on the hosted form

Under a stored-method opt-in (with an identity owner) the form is opened with
the buyer's own `cardUserKey` from their mapping (none for a buyer without
one; `cardUserKey` / `cardToken` in `providerOptions` stay refused), so the
form lists saved cards and offers to save. When the paid form's detail names
the saved card, whichever of the return or the form webhook settles files it,
once, in the ticket owner's wallet: a card filed under another key than the
one the form was opened with is refused (`CardSavedWhilePayingRefused`); a
key minted by this save is stored on the mapping once, and if another save
stored a key first the minted card is deleted at the provider and nothing is
filed (`CardSavedWhilePayingRaced`); a card id already in another wallet is
refused and never moved. Without the opt-in, a card saved on the form stays
only in the buyer's provider wallet.

## Resuming and abandoned steps

- The provider's status reads return no buyer step, so the ticket keeps it
  (`metadata.resumeAction`) and a resumed start (`pendingIntentReused: true`)
  hands it back in `next_action` with `next_action.actionExpiresAt`: the hosted
  form's `paymentPageUrl` until the token's expiry (30 minutes), the 3-D Secure
  HTML for a default of 10 minutes. A 3-D Secure form larger than 32768
  characters is not kept (`PaymentResumeActionNotKept`).
- When the provider cannot be read (`PaymentStartPendingIntentUnreadable`), the
  same start (order, amount, currency, method) still resumes from the kept
  step while unexpired (`PaymentStartResumedFromRecordedStep`): one form token
  or one 3-D Secure payment captures at most once. A changed figure or an
  expired step answers `409 PAYMENT_START_INTENT_PENDING` until the provider can
  be read.
- A start with another method becomes a NEW attempt only when the open payment
  provably cannot capture, or is an untouched hosted form (retired); otherwise
  `409 PAYMENT_START_INTENT_PENDING` with `stepKind`, `actionExpiresAt` and
  `retryAfter`. A hosted form is provably dead once its token expired (plus 60
  s) and the form detail still reads `INIT_CHECKOUT_FORM`; the provider's
  "No payment details found" refusal on an untouched form is read as exactly
  that open form, never as an unreadable payment. A form whose detail reads
  `INIT_THREEDS` / `CALLBACK_THREEDS` has a payment under way and is never
  replaced or retired. A 3-D Secure payment at `INIT_THREEDS` is provably dead
  (it captures only through the service's own `3dsecure/auth`, never sent for a
  replaced payment); a failed one never blocks.
- **Past the bank's callback** (`CALLBACK_THREEDS`): the kept HTML carries a
  one-time bank session and is never handed back. Until the step is stale (its
  kept expiry plus 3 minutes, three times the 60-second call bound; for an
  older ticket its creation time plus the TTL) the start answers `409` with
  `stepKind: threeds` and `retryAfter`. After it the start settles `failed`
  (`THREEDS_STEP_ABANDONED`, `afterPaymentFailed` once) and opens a new
  attempt; the start never calls `3dsecure/auth`, and the return stops calling
  it two call budgets (2 minutes) before the stale instant, so a later bank
  callback is never authorised: its detail decides (captured: recorded; else
  `failed`, buyer redirected `status=failed`).
- A 3-D Secure payment the provider reads `SUCCESS` (an auth whose answer was
  lost) is recorded through the amount gate and the start answers `400
  PAYMENT_ALREADY_COMPLETED`; an `amount_mismatch` answers `400` too (an
  operator decides). A payment read failed or cancelled is settled so and a new
  attempt opens. An untouched hosted form plus another method retires the form
  (ticket `canceled`, `CHECKOUT_FORM_RETIRED`) and charges the new method.
- Every settle, and every other writer (both returns, the form webhook, the
  complete, the refresh), is a compare-and-set on the payment the ticket names
  AND the status read (a new attempt's claim is `started` too). Every new
  attempt gets a new key and `conversationId`. A step is only ever read from
  the order's own ticket after the ownership proof. A changed amount, or a
  resume after the kept step expired, also becomes a new attempt
  (`PaymentStartAttemptSuperseded`).

## Late captures on a payment the order left behind

- The ticket records the payments a start left behind
  (`metadata.retiredAttempts`: payment id, form token, step kind, settled
  status; the newest five; kept across restarts; a declined takeover of a
  crashed start leaves a `canceled` tombstone `start-released:<ms>:<attempt>`
  instead of deleting). A capture of such a payment (an old hosted-page tab, a
  long-lost auth) is found through that record (by the order the payment names
  and the recorded token or paymentId; an order id alone resolves nothing) and
  recorded once, with no capture lifecycle and no refund:
  - the new attempt is still being charged (the claim is held): listed under
    `metadata.retiredAttemptCaptures` with `orderNotYetPaid: true`, the claim's
    `paymentStatus` reading `start_claimed_late_capture` (`:2`, `:3` for
    further listings). If the new attempt captures, the order is paid twice
    (`orderPaidTwice: true`; refund the listed one); if it may still capture
    (review, bank fraud check, `CALLBACK_PECCO`, an unmapped status) it is
    recorded as usual with the list kept, and whichever writer settles it
    applies the same rule (approved: paid twice; rejected or failed:
    `captured_after_cancel`, with no `afterPaymentFailed`); if it cannot
    capture (refused, or a step only this service completes) the ticket moves
    to `captured_after_cancel`, `metadata.capturedAfterCancel` records the
    late payment (`newAttemptPaymentId`, `newAttemptStatus`), the new attempt is
    retired and its step dropped (the start answers `statusLiteral:
    captured_after_cancel`, a further start `400`); a charge refused before it
    was recorded also ends in `captured_after_cancel`, never deleted;
  - the new attempt is recorded and may still capture: listed beside it, the
    ticket not moved;
  - not captured otherwise: the ticket moves to `captured_after_cancel`
    (`otherPayment: true`, `retiredAttempt: true`); a still-open new attempt
    cannot complete over it;
  - the order already captured: it stays `success` and lists the capture.
- Each listing names `orderId`, `paymentId`, `amount`, `currency`,
  `capturedAt`; nothing is cancelled at the provider. One
  `PaymentCapturedAfterCancel` ERROR line asks an operator to refund at the
  provider or fulfil. Every writer of a listing compare-and-sets (on the
  `paymentStatus` it read, or on `updatedAt` where no status moves), so
  concurrent arrivals record each capture once with one ERROR line and no
  entry is lost.
- **`afterPaymentCapturedAfterCancel`** runs once per recorded capture, on
  every path, including a capture of the payment a `canceled` ticket records.
  `resource.metadata.lateCapture.case` is `capturedAfterCancel`, `paidTwice`
  or `pending`; a `pending` listing gets ONE follow-up when its attempt is
  decided (`resolves: 'pending'` with the decided case); a listing never
  decided gets none. A hook reads `resource.metadata.lateCapture`, never the
  ticket's field names; guard missing levels with `?.` and narrow values
  before use.
- **The retired-form backstop.** The provider cannot invalidate a form token,
  so the review sweeper's tick makes ONE detail read of each retired form, 5
  minutes after its expiry plus the 1-minute grace (the token's expiry, else 30
  minutes after retirement), kept as `formCheck` and
  `metadata.retiredFormCheck.dueAt`: paid is recorded through the checkout
  return's seam; untouched or failed is marked (`untouched` / `refused`) and
  never read again; a failed read or a payment still under way is retried
  after 5 minutes doubling, at most 5 reads, then `PaymentRetiredFormCheckGaveUp`
  (`gave-up`). The read uses the entry the attempt was started with
  (`formCheck.readWith`); an unregistered entry is a failed read; a due ticket
  naming no order is closed (`PaymentRetiredFormCheckUnprocessable`). A retired
  3-D Secure step needs no backstop. The backstop never cancels or refunds.
- Operator view: event rows carry a `source` (`vendor` for provider webhooks,
  `return` for the browser returns, `start` and `sync` for the service's own
  writes, `backstop` for the retired-form check).

## Marketplace (sub-merchants)

- **`marketplaceActive: true`** declares a marketplace-activated account. Such
  an account refuses a `PRODUCT` item with no `subMerchantKey` (`5077`,
  measured) on every endpoint (hosted form, 3-D Secure initialize, `/payment/auth`;
  saved card, direct card, recharge alike). With the key on, every basket is
  routed from the persisted order row and `paymentGroup` is the service's (a
  caller's `providerOptions.paymentGroup` is accepted and overwritten; a
  caller `subMerchantKey` / `subMerchantPrice` is refused
  `400 PAYMENT_ROUTING_FIELD_FORBIDDEN`; an internal contradiction is `400
  IYZICO_MARKETPLACE_ROUTING_CONFLICT`). Without the key every request is as
  on a plain account.

  | The order row | Routing | Sent |
  |---|---|---|
  | names a seller | split | `paymentGroup: PRODUCT`, the seller's `subMerchantKey` and share as `subMerchantPrice` on every item |
  | no seller, `ownSaleStrategy: listing` (default) | own | `paymentGroup: LISTING`, no key on any item (a key on a LISTING payment is refused) |
  | no seller, `ownSaleStrategy: ownSubMerchant` | own | `paymentGroup: PRODUCT`, `ownSubMerchantKey` on every item, `subMerchantPrice` = item price |

- LISTING is verified on the sandbox (non-3DS `/payment/auth`, one VIRTUAL
  item): the detail reports the item `transactionStatus: 2`, `subMerchantKey:
  null`, `subMerchantPrice: 0`, `subMerchantPayoutAmount: 0`, the whole payout
  to the merchant; it needs no approval. The same through 3-D Secure or the
  hosted form is not measured.
- After a capture the service approves own-sale items
  (`/payment/iyzipos/item/approve`) ONLY when the provider reports them awaiting
  approval (`transactionStatus: 1`), so in practice only `ownSubMerchant`
  items; idempotent, never failing the capture (`IyzicoOwnSaleApprovalFailed`,
  retried on the next read; `IyzicoOwnSaleItemApproved`). A retake that adopts
  a lost charge does not approve; the next detail read does. Two concurrent
  reads may both approve; the second is refused and ignored. Switching to
  `listing` AND removing `ownSubMerchantKey` makes old own items look like
  seller items: keep the key while old sales can be read. An own sale books no
  seller payout, release row or earnings.
- Refusals: an own sale under `ownSubMerchant` without a key, or an invalid
  strategy, is `400 IYZICO_OWN_SALE_NOT_CONFIGURED`. Design time:
  `PAYMENT_PROVIDER_OWN_SUB_MERCHANT_KEY_MISSING` (ERROR),
  `PAYMENT_PROVIDER_OWN_SALE_STRATEGY_INVALID` (ERROR),
  `PAYMENT_PROVIDER_OWN_SALE_KEYS_INERT` (WARNING, without
  `marketplaceActive`).
- **Subscriptions and sub-merchants cannot share an account**: plan
  provisioning and the subscription form fail there ("Sistem hatasi"). A
  hosted-mode subscription bound to a marketplace entry (`marketplaceActive`,
  or a marketplace opt-in on the same entry) is an ERROR reported twice,
  `PAYMENT_PROVIDER_MARKETPLACE_SUBSCRIPTION_INTERLOCK` (entry) and
  `IYZICO_SUBSCRIPTION_MARKETPLACE_INTERLOCK` (subscription, naming
  `subscriptionMode: "tokenized"`). Use a separate entry for a plain account,
  or tokenized mode. Two entries pointing at one account cannot be told apart
  at design time.
- **Sub-merchant onboarding.** `subMerchantExternalId =
  <subMerchantPrefix><connected account id>` (the provider has no prefix
  concept; changing the prefix does not migrate). A provisioning attempt under
  a known external id returns the existing sub-merchant; a hand-onboarding
  create gets the provider's duplicate refusal; a hand-supplied external id
  containing `:` is `400 CONNECTED_ACCOUNT_EXTERNAL_ID_RESERVED`. An unknown
  `subMerchantType` is `400 CONNECTED_ACCOUNT_SELLER_TYPE_INVALID`; a missing
  mandatory field `400 CONNECTED_ACCOUNT_FIELDS_REQUIRED` (both local). On a
  plain account the provider refuses ("only available for marketplace"): `409
  PROVIDER_MARKETPLACE_NOT_ACTIVATED`, keeping that first refusal even when a
  retry fails with a generic error (the record is per replica memory; a restart
  forgets it). A sub-merchant without an IBAN is accepted but cannot be settled
  to (`5068`).
- **Updating a sub-merchant** is `PUT /onboarding/submerchant` with the
  `subMerchantKey` in the body, signed over that path (the earlier
  `/onboarding/submerchant/update` POST is not served). An update is a full
  statement (`iban`, `email`, `gsmNumber`, `address` and the type's identity
  fields every time): a sparse patch is completed from the provider's detail
  read (by the stored external id), the patch's fields winning. The read
  returns no `contactName`, `contactSurname` or `taxNumber`, so a PERSONAL
  update carries the contact name, a LIMITED_OR_JOINT_STOCK_COMPANY update the
  tax number. `subMerchantType` is never sent and cannot change (another type
  is a typed `400`). A provider refusal is a typed `422` naming the field and
  listing the type's missing fields; an authentication code (1000 to 1009) or
  HTTP 401 stays a `502` provider authentication failure.
- **Sub-merchant state.** No usable change notification exists; the onboarding
  progress read re-reads the sub-merchant and maps its state fail safe:
  `ACTIVE` -> `verified`, payouts and charges on; `PASSIVE`, `INACTIVE`,
  `SUSPENDED`, `BLOCKED`, `RESTRICTED`, `DEACTIVATED`, `REJECTED`, `CLOSED`,
  `DELETED` and any unknown value -> `restricted`, off; `PENDING`,
  `WAITING_FOR_APPROVAL`, `UNDER_REVIEW`, `IN_REVIEW`, `CREATED` -> `pending`,
  off; no state -> unchanged. Charges are reported as
  `metadata.chargesEnabled` (no column). The state field name is not measured
  (read as `subMerchantStatus`); a live read most likely carries none, so use
  the platform suspension to stop a seller. `payoutEnabled` and KYC are not
  read for holds on this brand.
- **Releasing the seller's share (`settlementRelease`).** There is no
  standalone payout: a seller's split share is released by approving the
  charge's split items (keyed by `paymentTransactionId`). With
  `settlementRelease` (`mode`: `onDate` + `releaseAtProperty`, `onStatus` +
  `statusProperty` + `releaseOnStatus` (exact, case-sensitive), `manual`,
  `onCapture`) the capture books ONE `sys_<X>Payout` row per sale, `held`
  (`metadata.payoutGate.holdReason: awaiting_release_date` for `onDate`),
  with the split items' ids (`metadata.providerItemIds`, from the capture's
  item transactions, else resolved from the detail at release) and the sale id
  at `metadata.orderId` and `metadata.settlementRelease.orderId` (both strings,
  never sent to the provider). The payout scheduler approves the stored items
  exactly once when the condition holds (`manual`: a payout created for the
  sale with `metadata.orderId`).
  - Before every release, and on every tick even under another hold, the sale
    is re-checked from the service's own records: fully refunded, canceled or
    a lost dispute cancels the row (`failed`, `canceledReason`
    `sale_refunded` / `sale_canceled` / `dispute_lost`,
    `failureReason: SETTLEMENT_RELEASE_CANCELED`, `afterPayoutFailed`); an
    open dispute holds it (`dispute_open`); a pending refund holds it
    (`sale_refund_pending`, not liftable by an operator); a partial refund
    holds it (`sale_partially_refunded`) until an operator creates a payout
    for the sale, provided a positive succeeded refund amount is recorded (with
    no authoritative amount it stays `sale_refund_amount_unknown`). The
    released row books the remaining share, `share - share x refunded / sale
    amount` (a 200 share of a 250 sale with 50 refunded books 160;
    `originalAmount` and `refundedAmount` recorded; without a sale amount the
    whole refund is deducted), recomputed under the scheduler's claim. What the
    provider's approval pays for a partially refunded item is not measured:
    reconcile with its settlement report.
  - An operator payout naming the sale moves the row to `scheduled`; the next
    scheduler pass (default every 60 seconds) sends it. The caller's amount is
    neither used nor compared; the row's amount is sent. A suspended seller
    holds the row (`seller_suspended`). A refund made after the release was
    sent does not touch the row (it stays `in_transit`): recover at the
    provider.
  - A payout naming an item of a booked, unsent release row directly is `409
    SETTLEMENT_RELEASE_ITEM_HELD`; a `manual` payout naming a sale with no
    booked row is `409 SETTLEMENT_RELEASE_NOT_BOOKED`.
  - Design time: `SETTLEMENT_RELEASE_PROVIDER_DRIVEN_CADENCE` (the brand's
    default `payoutCadence` is `provider_driven`, which books nothing; set
    `on_demand` or `scheduled`), `SETTLEMENT_RELEASE_PLATFORM_SETTLED`,
    `SETTLEMENT_RELEASE_DATE_PROPERTY_REQUIRED`,
    `SETTLEMENT_RELEASE_STATUS_REQUIRED`,
    `SETTLEMENT_RELEASE_WITHOUT_SELLER_BINDING`,
    `SETTLEMENT_RELEASE_WITHOUT_CHECKOUT`, and
    `SETTLEMENT_RELEASE_LANGUAGE_UNSUPPORTED` from a compiler that does not
    implement it. Do not run an older "cron creates a payout per ended sale"
    workaround beside a release.
- **Ordinary payouts** name what they approve in metadata
  (`paymentTransactionIds`, `paymentTransactionId`, or `transferGroup` read as
  one, or `paymentId`), kept when the payout is booked for later and sent at
  release; naming nothing is a typed `422` and the row ends `failed`. Named
  transactions need `metadata.paymentId`: the adapter reads that payment and
  approves only when every id is its item paid to the payout's destination
  (`422 PAYOUT_TRANSACTION_NOT_DESTINATION`; `422
  PAYOUT_TRANSACTION_UNVERIFIED` without `paymentId`, no call at all).
  `paymentId` / `orderId` must be a string or number (a numeric paymentId is
  read as its digits); an array or object is refused `422`
  (`PAYOUT_SALE_ID_INVALID` at booking, `PAYOUT_PAYMENT_ID_INVALID` at the
  adapter). The keys `settlementRelease`, `providerItemIds`, `payoutGate` and
  `idempotencyKey` are the service's own and are dropped from caller metadata.
  If one approval succeeds and a later item fails, the payout reports
  `PAYOUT_PARTIALLY_APPROVED`, stays `outcome_unknown`, is never resent
  automatically, and keeps `metadata.partialPayout.approvedTransactionIds` and
  `requestedTransactionIds` (complete lists, beyond the 255-character
  `failureReason`) for reconciliation.

## Subscriptions in hosted mode (default)

- There is no server-side card path (the direct subscription call takes a card
  number, which the service never holds): every subscribe (raw route or
  `SubscriptionAction` stage `subscribe`) opens the hosted subscription
  Checkout Form.
- An email is required (the subscription customer is keyed on it): from
  `metadata.buyer`, else the session (`email`, `name`, `surname`; a `buyer`
  key in the body is ignored); none is `400 SUBSCRIPTION_BUYER_EMAIL_REQUIRED`.
  Other buyer and address fields fall back to placeholders; send real values.
  `gsmNumber` is sent only when given; `shippingAddress` defaults to
  `billingAddress`. `returnUrl` (raw route only) is stored on the row, never
  sent. The form's callback is the service's own subscription return route; a
  body `checkoutCallbackUrl` is overwritten; with no public URL configured the
  subscribe is `400 SUBSCRIPTION_CHECKOUT_CALLBACK_MISSING`.
- The subscribe answers a subscription that is NOT live:
  `providerSubscriptionId: "pending:checkout:<token>"`, `statusLiteral:
  "pending_provider"`, plus `checkoutForm` (`token`, `checkoutFormContent`,
  `paymentPageUrl`, `tokenExpireTime`). It grants nothing: no
  `subscription.created`, no `afterSubscriptionCreated`. A Business API that
  runs the action must return `checkoutForm`.
- The return reads the form result by token, never from the POST body:
  `ACTIVE` -> the provider's reference, `active`, one `subscription.created`
  (`cf-return-subscription-<token>`), `afterSubscriptionCreated` once; another
  status (`UNPAID`, `PENDING`) -> mapped status, no lifecycle; `failure` ->
  `provider_failed` with `failureReason`; no answer -> unchanged, 5xx, a later
  POST settles. Then `303` to `returnUrl` with `subscriptionId` and `status`,
  or a JSON `{ ok, orderId, subscriptionId, providerSubscriptionId,
  statusLiteral }`. A repeated POST writes nothing and never moves the row
  back; an unknown token or another provider's route is `404`.
- A form nobody finishes stays `pending_provider` and the recharge scheduler
  ignores it. A cancel first reads the form: a subscription it produced is
  canceled at the provider under its real reference; none produced closes the
  row locally (`canceled`, `cancelAtPeriodEnd: false`, `?when=` ignored, the
  sentinel kept); a failed read or cancel answers an error and the row stays
  pending. Contention ends in `409 SUBSCRIPTION_IN_PROGRESS` when it cannot be
  decided. A `canceled` row stays canceled if the buyer finishes the form
  later (status `canceled`, `SubscriptionCheckoutConfirmedAfterCancel` names
  the provider subscription an operator must cancel).
- While a row is pending, another subscribe by the same owner for the same
  plan is `409 SUBSCRIPTION_IN_PROGRESS` naming the earlier ids. A pending
  sweep settles a form the buyer finished without the return.
- On a hosted subscription every cancel is immediate (no period-end cancel at
  the provider), so `nonOperatorImmediateCancel: false` cannot hold a buyer to
  period end: keep the buyer off the route with `cancelRoles`.
- **Built-in reconcile.** Because no cancel or expiry webhook exists, the
  recharge worker reads open rows (`trialing`, `active`, `past_due`, never a
  `pending:` sentinel) back once `currentPeriodEnd` has passed, otherwise at
  most once per hour per process (a row first seen waits one interval; `0`
  disables). A changed status is recorded as the event a webhook would carry
  (`subscription.canceled`, `.expired`, `.past_due`, `.paused`, `.renewed`),
  once per observed status, and dispatched like a webhook; a failed read is
  one `SubscriptionReconcileFailed` WARN. `POST
  /v1/<object>subscription/:subscriptionId/refresh` (a payment operator or a
  service caller) does it at once and answers `{ outcome: "changed" |
  "unchanged", providerStatus, eventType, subscription }`; `404` unknown, `409
  SUBSCRIPTION_NOT_REFRESHABLE` for a row naming nothing confirmed.
- A hosted renewal's `invoice.paid` issues ONE invoice per provider order when
  the subscription object is its own invoicing object with `issuePolicy:
  "onPaymentCaptured"` (the order reference is the key; redelivery issues
  nothing twice). An invoicing object sourced from another subscription object
  uses `issuePolicy: "onSubscriptionInvoicePaid"` with `sourceObjectName`;
  each provider invoice is claimed once. Merchant-of-record events never issue
  a second invoice.

## Subscriptions in tokenized mode (`subscriptionMode: "tokenized"`)

The provider's subscription module is not used: the buyer pays the first
period with an ordinary payment that saves the card, and the recharge
scheduler charges that card merchant-initiated every period (family rules).
This is the mode for a marketplace account; every recharge there is an own
sale (`marketplaceRouting: { mode: "own" }`, basket by `ownSaleStrategy`). An
invalid `subscriptionMode` value warns `PAYMENT_PROVIDER_SUBSCRIPTION_MODE_INVALID`.

- **Plans** stay in the service's catalog; provisioning stamps
  `providerPlanId` = the plan `code` and calls nothing at the provider.
- **The opening payment** must SAVE the card (direct card with
  `saveCard: true`, or the hosted form with `storePaymentMethod: true`);
  neither possible is `IYZICO_TOKENIZED_SUBSCRIPTION_NO_CARD_SAVE` (ERROR). Its
  amount is the first period: make it the plan amount.
- **3-D Secure prerequisite.** A recharge is never sent to 3-D Secure. It
  succeeds only when the entry's model allows it (`verifyOnce`, so the opening
  payment's 3-D Secure marks the card, or `threshold` above the plan amount)
  AND the account allows non-3DS charges. Otherwise it is settled `failed`
  (`RECHARGE_REQUIRES_3DS_VERIFIED_CARD`). No `savedCardThreeDSMode` warns
  `IYZICO_TOKENIZED_SUBSCRIPTION_THREE_DS_MODE_MISSING`.
- **The subscribe** must use the generated route (signed in as the buyer,
  body `{ "providerPlanId": "<plan code>" }`), which proves the card; a
  `SubscriptionAction` stage `subscribe` proves nothing and is an ERROR
  (`IYZICO_TOKENIZED_SUBSCRIPTION_ACTION_SUBSCRIBE`; `cancelSubscription` and
  `refresh` actions are fine). It opens the row locally
  (`providerSubscriptionId: itok_<uuid>`, `active`, or `trialing` with a trial
  end) and stamps `nextRechargeAt` one interval out, after checking: the
  order's payment is `success`, else `409
  SUBSCRIPTION_OPENING_PAYMENT_NOT_SETTLED`; the buyer has a provably own
  stored card (`403 PAYMENT_METHOD_NOT_OWNED` for a named card that is not;
  else the default, else the most recent; none: `409
  SUBSCRIPTION_STORED_CARD_REQUIRED`); the plan is in the catalog (`409
  SUBSCRIPTION_PLAN_NOT_PROVISIONED`); the caller holds the route's roles
  (`403 PAYMENT_ROLE_REQUIRED`).
- **The verified fact is read ONCE, at subscribe**, and kept on the row with
  the card and the session buyer's email / name / surname. The buyer must
  subscribe AFTER the 3-D Secure return settled the opening payment (the
  return writes `success`, files and marks the card, then redirects). Within
  30 seconds of the settlement a card not filed or not verified yet is re-read
  up to 8 times 250 ms apart (about 2 seconds), then `409
  SUBSCRIPTION_OPENING_PAYMENT_NOT_SETTLED` (retry); the subscribe never pins
  early. Past 30 seconds the card found is the answer, and an unverified card is
  pinned as it is: every recharge fails and dunning ends the subscription. A
  card added later through the add route is not verified.
- **One live subscription per order** (live = not `canceled`, `expired`,
  `provider_failed`, not archived): a repeat answers `200` with the open
  subscription and `metadata.replayed: true` (nothing written or charged, no
  hook); concurrent subscribes insert under an order-derived key so one lands;
  another plan is `409 SUBSCRIPTION_ALREADY_OPEN` (extras `subscriptionId`,
  `providerSubscriptionId`, `planId`, `statusLiteral`); a hosted row still
  opening is `409 SUBSCRIPTION_SUBSCRIBE_PENDING`; after a cancel or expiry a
  new row opens. Every answer carries `metadata.subscriptionId`. The subscribe
  records `subscription.created` itself and runs `afterSubscriptionCreated`
  once. With `statusProperty` set the status is mirrored on the order row
  (`pending_provider` and `provider_failed` never). The subscription table's
  database events are row-change events (one `-created` per row, one
  `-updated` per later write, even a write that changes nothing); prefer the
  lifecycle events or the status mirror for a subscription feed. A paid opening
  order whose subscribe never ran has no subscription and none is opened
  automatically: the client subscribes when it finds one (safe to repeat).
- **Every period** the recharge charges the plan amount with `/payment/auth`,
  merchant-initiated, on the PINNED card (`metadata.providerMethodId`), never
  the wallet's current default. Success announces `subscription.renewed` and
  `invoice.paid` (with `issuePolicy: onPaymentCaptured` the cycle invoice is
  keyed `recharge:<subscriptionId>@<cycle>`). A refused recharge (declined or
  removed card, fraud check) is settled `failed` with the provider's code and
  takes a dunning step; only a fraud-review hold stays `started`. A transport
  error leaves the outcome unknown: the next pass looks the cycle's charge up
  by its conversationId first and adopts it.
- **One charge per cycle.** A pass claims the cycle with a conditional write
  (`SubscriptionRechargeClaimHeld` for a skipped holder,
  `SubscriptionRechargeClaimLost` for a pass whose claim was taken). A claim
  older than the start-claim TTL is taken over with the look-up first. The
  remaining window: a first-pass request that reaches the provider after the
  takeover's look-up (more than about four minutes after the claim) can
  charge the cycle twice; lowering the TTL widens it.
- **Cancel and re-price** write only the row, with no provider call:
  `?when=immediately` ends it (`canceled`, `canceledAt`, `nextRechargeAt`
  cleared); `period_end` (default) sets `cancelAtPeriodEnd`, which stops
  recharges, but the row stays `active` after the period (nothing moves it to
  `canceled`). `:id` is the row id (tried first) or `itok_<uuid>`. The answer
  is built by the adapter, not read from the row (a `period_end` cancel
  answers `canceled` with empty `customerId` and `planId`): show the row. A
  re-price names a catalog plan (`409 SUBSCRIPTION_PLAN_NOT_PROVISIONED`);
  `{ "cancelAtPeriodEnd": true|false }` is accepted.
- **Roles.** `subscribeRoles` gates the subscribe route, `cancelRoles` the
  `DELETE`, `changeRoles` the `PATCH` and the card change and card read routes;
  without them the shared `checkRoles` (else `routeAccess`) applies, and a
  buyer role in `checkRoles` alone can also re-price to a cheaper plan and
  cancel at once. Once any per-route list is declared, a `providerPlanId` on
  the `PATCH` and `?when=immediately` are kept for a platform payment operator
  (`superAdmin`, `admin`, `saasAdmin`; `superAdmin`, `saasAdmin` on a
  multi-tenant project) or a service caller, else `403
  SUBSCRIPTION_OPERATOR_REQUIRED`; `nonOperatorReprice` /
  `nonOperatorImmediateCancel` widen (`true`) or narrow (`false`) this. The
  card change route serves only the subscription's own buyer, so put the
  buyer's role in `changeRoles` and leave `nonOperatorReprice` unset (the
  buyer may then toggle `cancelAtPeriodEnd`).
- **Changing the card**
  (`POST /v1/<object>subscription/:subscriptionId/payment-method`, the buyer
  only; anyone else `404`; emitted only for tokenized iyzico objects). The body
  is exactly one of `{ "paymentMethodId": ... }` or `{ "paymentUserParams":
  { "cardInfo", "saveCard": true, "return_url" } }` (neither or both: `400
  SUBSCRIPTION_PAYMENT_METHOD_CHANGE_INVALID`; a closed subscription: `409
  SUBSCRIPTION_NOT_CHANGEABLE`).
  - A saved card must be the caller's own (`403 PAYMENT_METHOD_NOT_OWNED`) and,
    under `verifyOnce`, verified (`409 PAYMENT_METHOD_NOT_VERIFIED`). An active
    or trialing subscription is re-pinned at once, nothing charged
    (`outcome: "repinned"`, or `"unchanged"` for the same card).
  - A past_due subscription pays its outstanding cycle on the new card at once,
    buyer present, through the scheduler's cycle claim (`409
    SUBSCRIPTION_RECHARGE_IN_FLIGHT` while another charge runs): success stamps
    the period (`active`, `dunningAttempts` 0), pins the card and announces
    `invoice.paid` once (`outcome: "paid"`); a refusal is `422
    SUBSCRIPTION_RECHARGE_REFUSED` and changes nothing (the old card stays
    pinned, the dunning schedule is untouched); a 3-D Secure step answers
    `outcome: "action_required"` with `nextAction`, and the return settles the
    cycle, files and pins the card and redirects (`orderId` = the subscription
    id). The scheduler leaves such a settled cycle to its writer for a short
    grace; if the writer never returns the scheduler stamps it and still pins
    the change's card (`SubscriptionCardChangeSettledByScheduler`; a new card
    nobody filed leaves the old one, `SubscriptionCardChangeSettleMissed`). An
    abandoned step stops holding the cycle past its expiry, a refused one at
    once. A parked subscription (dunning ended `pastDue`, or a missing card)
    has its cycle opened by the change and is parked again exactly as it was
    if the change fails; a lost answer releases the cycle and the next pass
    only LOOKS the charge up (never charging the old card).
  - A new card needs `saveCard: true` (`makeDefault: true` also makes it the
    wallet default) and is charged as a direct card; under `verifyOnce` it is
    ALWAYS charged through 3-D Secure so the pinned card is verified. On an
    active or trialing subscription a new card is proven by a verification
    charge of `1` of the plan's currency (configurable), always 3-D Secure, on
    the subscription's ticket under its own anchor: the answer is
    `action_required` with `verification: { amount, currency }`; the return
    files, marks and pins the card (audited) and voids the charge
    (`/payment/cancel`, recorded so it is voided once); no period is paid and
    the next recharge date does not move. A void the provider refuses logs
    `SubscriptionCardVerificationVoidFailed` (refund manually). While a
    recharge is due or a step is open: `409 SUBSCRIPTION_RECHARGE_IN_FLIGHT`.
    An object that files no new card refuses one `409
    SUBSCRIPTION_NEW_CARD_NOT_ACCEPTED`. Whether the provider accepts a smaller
    or zero amount and a same-day cancel on a live account is not measured.
  - Every re-pin is audited in `metadata.paymentMethodChanges` (the 20
    newest: `by`, `at`, `via`, `providerMethodId`, `previousProviderMethodId`,
    `threeDSVerified`; no card data). The answer: `outcome`,
    `subscriptionId`, `statusLiteral`, `nextRechargeAt`, `paymentMethod`
    (`providerMethodId`, `threeDSVerified`) and, after a charge, `paymentId`
    (and `nextAction`).
- **Reading the pinned card**: `GET` on the same path (same gate, owner only)
  answers `{ subscriptionId, statusLiteral, paymentMethod, reason }` with
  `paymentMethod: { paymentMethodId, last4, brand, threeDSVerified }`, never
  card data; `null` with `reason: "NO_CARD_PINNED"` or
  `"PAYMENT_METHOD_NOT_IN_WALLET"`.
- **Recharge now (test tool).** On a non-production deployment only, a
  platform operator can run a subscription's next recharge at once through the
  scheduler's own path against the bound account
  (`POST /v1/payments/admin/recharge-now/<object>/:subscriptionId`); anything
  else is `404`. It is idempotent per period (`outcome: "already-charged"`
  for a cycle already charged; a due recharge is always charged; a dunned one
  one attempt per call) and answers `outcome` (`recharged`, `failed`,
  `replayed`, `already-charged`), `reason`, `subscription` and `payment`; `409
  RECHARGE_NOT_DUE` when there is nothing to run.
- Tokenized-mode objects have no hosted refresh route or reconcile pass. A
  compiler that does not implement the mode refuses it
  (`IYZICO_TOKENIZED_SUBSCRIPTION_LANGUAGE_UNSUPPORTED`).

## Testing without card data

- The detail read (`POST /payment/detail` by `paymentId` or
  `paymentConversationId`) is the source of truth for what the provider did:
  `paymentStatus`, `fraudStatus` and `itemTransactions[]` (`transactionStatus`
  2 = settled, 1 = awaiting approval; `subMerchantKey`, `subMerchantPrice`,
  `merchantPayoutAmount`, `subMerchantPayoutAmount`).
- A probe that prints provider answers prints only call, `status`,
  `errorCode`, `paymentId`, `fraudStatus`, `paymentStatus` and the item
  transaction figures: never a request body, card, key, auth header,
  `cardToken`, `cardUserKey` or `errorMessage`.
- `POST /v1/payments/admin/simulate-capture/<object>/<orderId>` drives a
  started payment to captured only on the mock; on real sandbox credentials it
  is `409 SIMULATE_CAPTURE_REAL_PROVIDER` and writes nothing. A simulated
  capture's ticket, invoice and fiscal source are marked simulated, and a real
  fiscal integrator refuses a simulated source off production
  (`FISCAL_SIMULATED_SOURCE_REFUSED`). In mock mode
  `POST /v1/<object>mockauthenticate/:orderId` completes a hosted form through
  the ordinary complete path, and the mock's 3-D Secure HTML posts to the real
  return route.
- The iyzico mock applies the marketplace basket rule (`5077` for an unkeyed
  PRODUCT item, a refusal for a keyed LISTING item), answers LISTING items as
  measured, keeps `ownSubMerchant` items awaiting approval until approved,
  models a 3-D Secure cancel as exactly `status`, `conversationId` and
  `mdStatus`, assumes one payment per form, carries no sub-merchant state by
  default (a non-`ACTIVE` state refuses keyed charges and approvals,
  `MOCK_SUBMERCHANT_NOT_ACTIVE`), and offers the fraud scenarios
  `fraud_review`, `fraud_review_clears` and `fraud_reject`.

## Owed before production

Measure on the sandbox: what `/payment/auth` and `/payment/detail` carry for a
payment under review; the effect of `forceThreeDS`; the live field list of a
3-D Secure cancel; the registered-card pair locations; the sub-merchant state
field; the approval amount of a partially refunded item; the verification
charge amount and void; a chargeback payload.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
