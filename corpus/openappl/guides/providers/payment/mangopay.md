---
title: "Payment providers: Mangopay"
---

# Mangopay

The Mangopay rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

A wallet-based electronic money institution, marketplace first: every
Mangopay user, natural or legal, is already a sub-merchant. Strong on
connected accounts, KYC, transfers and payouts. No subscriptions.

## Capabilities

`supportsSubscriptions: false` (`subscriptionSemantics: "unsupported"`: bind
a second provider for subscription objects; subscription calls throw
`CapabilityLimitedError`); `supportsApplePayGooglePay: false`;
`supportsDefaultCard` and `isMerchantOfRecord` false; everything else true;
`webhookStyle: "refetch"`.

## Configuration rules

- `payInDefaultReturnUrl` is required to construct.
- `baseUrl` is the host the adapter calls, so it is what live detection reads
  (a production host on a non-production deployment is refused); behind an
  unrecognised host (a proxy) detection reads `environment`
  (`sandbox` / `production`), which otherwise only picks the KYC link host.
- **The credited wallet is configuration.** Every pay-in credits the
  deployment's configured escrow wallet with a fee of 0; sellers are paid from
  it by transfers. A start without it configured is a `400` naming the missing
  setting. A caller that sends `creditedWalletId`, `CreditedUserId` or
  `feeAmount` (in `providerOptions` or metadata) is refused `400
  PAYMENT_ROUTING_FIELD_FORBIDDEN`. The accepted caller extras are
  `useWebFlow`, `cardType`, `culture` and `templateUrlOptions`.
- Every pay-in sends `SecureMode: "DEFAULT"`; a caller `secureMode` is
  refused `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`.

## Hooks: unsigned GET, re-read

Mangopay hooks are unsigned `GET` requests with `EventType`, `RessourceId`
(Mangopay's spelling; `ResourceId` is accepted too) and `Date` in the query.
The route:

1. validates the query shape (`400` otherwise);
2. re-reads the named resource with the entry's own credentials (pay-ins,
   refunds, payouts, disputes, users, KYC documents, mandates, transfers);
3. checks the answer is the object named (same `Id`; for transactions the
   matching `Type` / `Nature`, any refund `Nature: REFUND`) within a 1.5 s
   budget (on expiry `502`);
4. builds the event from that answer: the fetched `Status` (a user's
   `KYCLevel`) decides the event type, never the query's `EventType`, and the
   event id is keyed on the fetched state, so a late hook for an old state and
   the hook for the current one record one event.

A hook naming a resource the adapter does not re-read (UBO declarations,
dispute documents, account events) or an id Mangopay does not know is
acknowledged `200` with `ignored` and not recorded; a failed re-read answers
`502` so Mangopay retries. A `POST` to the hook URL is refused `401
SIGNATURE_INVALID`.

## Wallet model and lifecycle

- PayIn (card / bank -> wallet), Transfer (wallet -> wallet: seller and fee
  split), PayOut (wallet -> bank). A connected account is a natural or legal
  user, with a wallet provisioned alongside.
- **A pay-in completes itself**: no capture step, no complete call. The start
  creates a hosted card web pay-in, or, with a saved card (`paymentMethodId` =
  the Mangopay `CardId`), a direct pay-in unless `providerOptions.useWebFlow`
  is `true`. The answer is `requires_redirect: true` with `redirectToUrl` =
  Mangopay's `RedirectURL` (hosted) or `SecureModeRedirectURL` (3-D Secure on
  a direct pay-in) whenever one is returned. The buyer lands on the start's
  `return_url`, else `payInDefaultReturnUrl`.
- `PAYIN_NORMAL_SUCCEEDED` / `PAYIN_NORMAL_FAILED` (re-read) record the
  outcome and run `afterPaymentCaptured` / `afterPaymentFailed`; the refresh
  backstop reads the pay-in when the hook is late. The adapter's confirm only
  re-reads, so a `complete` stage would only refresh: author none.
- A payout to a real bank account is batched: it is created
  `statusLiteral: 'scheduled'` and `PAYOUT_NORMAL_SUCCEEDED` flips it to
  `paid` (`afterPayoutPaid`), typically days later.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
