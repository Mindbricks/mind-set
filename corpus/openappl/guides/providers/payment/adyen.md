---
title: "Payment providers: Adyen"
---

# Adyen

The Adyen rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

Full surface: one-time, subscriptions through stored tokens (Recurring),
marketplace (Adyen for Platforms), KYC and disputes.

## Capabilities

All true except `supportsDefaultCard` and `isMerchantOfRecord`;
`subscriptionSemantics: "tokenized"`; `webhookStyle: "hmac"`. Refund and
payout reads may return reduced data depending on the account's permissions.

## Notifications

- Adyen sends HMAC-signed notification BATCHES; verification uses `hmacKey`
  (webhook-only: an entry without it is live but refuses its webhook route),
  and parsing yields one normalised event per notification item.
- An `AUTHORISATION` (success=true) is `payment.authorized` and reads
  `started`; only a `CAPTURE`, or the synchronous `Authorised` answer to the
  service's own immediate-capture request, reads `success`.
- Payouts and disputes reach the service through notifications only: Adyen
  has no endpoint to read a payout or fetch a dispute, so those calls answer a
  typed `501` on any transport.

## Amounts, references and metadata

- Every payment is captured immediately (`captureDelayHours: 0`); a caller
  cannot ask for manual or delayed capture, and a capture delay configured on
  the merchant account does not apply to payments the service starts: manual
  review must happen before the start.
- 3-D Secure / SCA are the service's: `executeThreeD`, `scaExemption`,
  `attemptAuthentication`, `authenticationData`, `threeDSRequestData` /
  `threeDS2RequestData`, `threeDSAuthenticationOnly` and `allowPartialAuth` in
  `providerOptions` (any depth) are refused `400
  PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`.
- Request metadata carries the caller's `providerOptions.metadata` plus
  `orderId` and `description` within Adyen's limits: 20 pairs, key 20
  characters, value 80 characters.
- Three-decimal currencies (BHD / KWD / JOD / OMR / TND) are handled.
- Saved-card / recurring-token ids are composite:
  `<shopperReference>:<recurringDetailReference>`; the reference half is sent
  as `storedPaymentMethodId`.
- **One reference per attempt.** Each start attempt is sent as `reference:
  "<orderId>:<attempt>"`, decoded back on answers and notifications:
  `orderId` is always the base order id (what the capture amount gate
  compares), the attempt rides in `metadata.adyenAttempt`. The ticket records
  its active attempt (`metadata.adyenAttempt`, `metadata.adyenReference`) and
  earlier ones in `metadata.adyenPriorAttempts`. Only the ACTIVE attempt is
  acted on: a late AUTHORISATION / CAPTURE of an earlier attempt runs no
  success lifecycle and is logged ERROR `PaymentAdyenAttemptEventUnmatched`. A
  legacy order-only reference settles only through an exact `pspReference`
  match and never binds a placeholder.
- Until Adyen assigns a `pspReference` the ticket holds the placeholder
  `adyen-action:<key>`.

## Adyen cannot be read back

Adyen Checkout has no payment read; the read answers a typed `501
PAYMENT_PROVIDER_READ_UNSUPPORTED` without a request. A refresh answers the
ticket as recorded from Adyen's answers and notifications
(`refreshedFrom: "ticket"`), with no provider call and no new lifecycle event.
Capture, cancel and refund take amount and currency from the service's
records (for a full refund, the captured amount less refunds already
recorded), never a default currency; a call without them is refused `400
PAYMENT_OPERATION_FIGURES_REQUIRED` before any request.

## One-time flow with 3-D Secure

- A first card is sent on the start as `paymentUserParams.paymentMethodData`
  (with a `return_url`), a stored one as `paymentMethodId`. `POST /payments`
  answers a final result or an action (redirect / challenge) the browser
  completes; the resulting `details` (or `redirectResult`) go to the generated
  `PATCH /v1/complete<x>payment/:orderId`, which sends `/payments/details`.
  The notification settles the ticket and runs the hooks.
- Never author a `PaymentAction` stage `complete` or `callback` for Adyen. A
  designer-authored `start` is optional. A `simple` stage stops after the
  create (Adyen's confirm needs the shopper's details): an action answer comes
  back `started` with `nextAction` and the complete route finishes it. A
  confirm without `details` is refused `400 PAYMENT_DETAILS_INVALID` on a
  live transport.
- **An abandoned challenge.** A recorded action gets an absolute local expiry
  (`metadata.adyenActionExpiresAt`, default 30 minutes, set once per
  attempt). Before it, a restart with the same amount, currency and method
  RESUMES the attempt (`pendingIntentReused: true`, nothing charged); a changed
  amount or another method answers `409 PAYMENT_START_INTENT_PENDING`. After
  it the restart still answers `409` (logged `PaymentAdyenActionExpired`): the
  expiry is local, not a cancellation at Adyen. The order is freed only by
  Adyen's confirmed end of the attempt (an AUTHORISATION `success=false`,
  CANCELLATION or EXPIRE notification with the attempt's reference, moving the
  ticket `failed` / `canceled`) or by an operator release. The complete route
  stays open for the attempt after the local expiry.
- **Operator release.** `POST
  /v1/payments/admin/adyen-attempts/:objectName/:orderId/release` with
  `{ "attempt": ..., "reason": ... }`, behind the payment admin guard
  (operator session with a platform role). It releases only an attempt still
  open on its placeholder (Adyen never named a payment), that is the one
  named, whose local expiry has passed: one compare-and-set moves the ticket
  `canceled` (`failureReason: ADYEN_ATTEMPT_RELEASED_BY_OPERATOR`) and records
  `metadata.adyenOperatorRelease` (`releasedBy` is the session user, never a
  header; logged `PaymentAdyenAttemptReleased` and audited). Refusals write
  nothing: `400 ADYEN_ATTEMPT_REQUIRED`, `400 ADYEN_RELEASE_REASON_REQUIRED`
  (1 to 500 characters), `404`, `409 ADYEN_ATTEMPT_MISMATCH`, `409
  ADYEN_ATTEMPT_NOT_RELEASABLE`, `409 ADYEN_ATTEMPT_NOT_EXPIRED`, `409
  ADYEN_ATTEMPT_MOVED`. A repeat answers `alreadyReleased: true`. Nothing is
  sent to Adyen: if Adyen still authorises the released attempt, its late
  event is refused and logged, and the buyer may have paid twice (refund at
  Adyen).

## Tokenized subscriptions

- The family recharge rules apply. A recharge is merchant-initiated:
  `shopperInteraction: ContAuth`, `recurringProcessingModel: Subscription`,
  the stored method and `shopperReference`; no shopper challenge is expected.
- The method must have been ENROLLED by the initial customer-initiated
  payment, and enrolment is the stored-method opt-in. The start then sends
  `storePaymentMethod: true` with a `recurringProcessingModel` of
  `Subscription` (when `planProperty` binds a plan with an interval) or
  `UnscheduledCardOnFile` otherwise (the checkout switch alone enrols card on
  file; recharges still need the subscription block). With the opt-in off a
  body `storeMethod` is dropped and validation warns
  `SUBSCRIPTION_STORE_PAYMENT_METHOD_OFF`; the payment is a plain
  `Ecommerce` charge.
- A first card under either switch is tokenized and, once paid, filed in the
  ticket owner's wallet (needs an identity owner). The subscribe pins a card on
  the row (`metadata.providerMethodId`): a body `providerMethodId` must be the
  caller's own saved Adyen card (`403 PAYMENT_METHOD_NOT_OWNED`), else the
  default card, else the most recently saved one; a caller with no saved card
  opens a subscription with no card and its recharges have nothing to charge.
- A recharge Adyen leaves in flight (`Received` / `Pending`, an asynchronous
  method) is neither charged nor dunned: the row keeps its anchor, the pass
  logs `charge-pending`, and the AUTHORISATION / REFUSED notification settles
  the cycle.
- Each subscribe mints `<shopperReference>:<planCode>:<uuid>`, so a buyer who
  canceled can subscribe again to the same plan (a new row); an older id
  without the suffix reads the same.
- **Open gaps of the generated subscribe route.** It does not write the card it
  was opened with onto the row, so a recharge falls back to the customer's
  default stored method, which a payment service cannot read when methods live
  in the identity owner (the first recharge then parks the row `past_due`,
  "method missing"); a `period_end` cancel makes no provider call and the row
  stays `active`, so the scheduler keeps charging, while an `immediately`
  cancel disables the contract at Adyen so recharges are refused and dunned
  to the cap; a paid recharge announces `subscription.renewed` but no
  `invoice.paid`, so `issuePolicy: onPaymentCaptured` issues no renewal
  invoice. Workaround: with an identity owner, prove the first recharge on a
  non-production deployment before going live; cancel `immediately` and also
  write a canceled flag of your own; invoice renewals from
  `subscription.renewed`.

## Mock coverage

The Adyen mock speaks Adyen's native JSON, so the adapter runs unchanged. The
mock-status entry lists every call family with `coverage: "present"` or
`"absent"`: `checkout`, `storedMethods`, `marketplace`, `transfer`, `payout`,
`dispute` (all present). They run over a brand-neutral marketplace state
machine (a new account holder is pending, `AWAITING_DATA`, payouts not
allowed, until onboarding completes; a payout never draws a balance past
zero; a defended dispute is under review, an accepted one lost). Scenarios:
`success`, `requires_action`, `decline`. A client must send Adyen's `test_`
card values (a mock client key cannot load Drop-in's secure fields); the
details fallback `{ paymentData: <payment id> }` is sent on the mock only.
Dispute calls send `merchantAccountCode` and read
`disputeServiceResult.success`: a closed dispute answers HTTP 200 with
`success: false` and is never reported as defended or conceded again. Defence
documents keep their type and content type only. Payout retries under the same
key return the first answer without drawing the balance again.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
