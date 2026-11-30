---
title: "Payment providers: Paddle"
---

# Paddle

The Paddle rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

Merchant of record for SaaS billing: subscriptions and one-time charges; no
marketplace, connected account, KYC, transfer or payout surface.

## Capabilities

`isMerchantOfRecord: true`; `subscriptionSemantics: "hosted"`;
`supportsDisputes: true` (fetch, submit evidence, accept);
`supportsMarketplace`, `supportsConnectedKYC`, `supportsDefaultCard` false;
`webhookStyle: "hmac"`. Marketplace calls fall through to
`CapabilityLimitedError`.

Saved methods: Paddle vaults the card. `supportsMethodAttach: false` (the
add route is `400 CapabilityLimitedError`), `supportsMethodList: true`,
`supportsMethodDetach: true` only with the composite
`<customerId>:<methodId>` id that the list and the `payment_method.*` webhook
mirror hand out (a bare id or an empty segment is refused `400`, never a silent
no-op; a legacy row stored with a bare id is addressed under its proven
customer). `setDefault` is a quiet no-op.

## Configuration rules

- `environment` is `sandbox` (default) or `live`, case ignored; any other
  value is refused at construction. `vendorId` and `apiKey` are required to
  construct.
- `webhookSecretKey` (the notification destination's secret) is
  webhook-only: without it the adapter takes payments and the webhook route
  answers `401 SIGNATURE_UNVERIFIABLE`.
- `webhookPublicKey` (an RSA key of the provider's older platform) is retired:
  a blueprint that carries it validates with the warning
  `PAYMENT_PROVIDER_RETIRED_CONFIG` (never an error) and the value is ignored.
- `priceMode` (`auto` / `explicit`) is kept for compatibility and changes
  nothing on a one-time charge.

## Webhook signature

The `Paddle-Signature` header is `ts=<unix>;h1=<hex>`; `h1` is the hex
HMAC-SHA256 of `<ts>:<raw body>` keyed with `webhookSecretKey`. A delivery
verifies when ANY `h1` matches (several are sent during a secret rotation) and
`ts` is within 5 seconds of the service clock (the replay window). Anything
else is `401 SIGNATURE_INVALID`. The `Paddle-Version` header is fixed at `1`.

## One-time payments

- **The charge is always the order amount.** The transaction item is an
  inline, non-catalog price for the order's amount and currency; a catalog
  price is never taken from request input (`metadata.priceId`, or the caller's
  `paymentMethodId` under `priceMode: "explicit"`).
- The transaction's `custom_data` accepts `providerOptions.custom_data`
  extras; every protected key the persisted order carries (the tenant column
  included) is then restored from the row, followed by `orderId`. A protected
  key absent from the row may still come from the caller. Neither input map is
  mutated.
- The start creates a transaction with `collection_mode: "manual"` and the
  start's `return_url` as the checkout URL; Paddle's `checkout.url` is
  `redirectToUrl`, with `requires_redirect: true` while the transaction is
  `draft`, `ready` or `billed`.
- Mapping: `transaction.paid`, `transaction.completed` -> `payment.captured`
  (ticket `success`); `transaction.billed` -> `payment.authorized` (ticket
  stays `started`); `transaction.payment_failed`, `transaction.past_due` ->
  `payment.failed`; `transaction.canceled` -> `payment.canceled`.
- The adapter's confirm switches the transaction to
  `collection_mode: "automatic"`; only a `PaymentAction` stage `complete` (or
  `simple`) calls it, no generated route does. Owed before production: a
  sandbox run of the one-time path to confirm whether a design needs that
  complete call. Do not rely on a one-time Paddle checkout without testing it
  end to end.

## Subscriptions

- A subscribe resolves the plan in the local catalog and sends its
  `providerPlanId` (a Paddle price id); the subscription is created with
  `collection_mode: "automatic"` and bills the method Paddle holds for the
  customer (no per-subscription method is sent).
- Delinquency has ONE producer: the dedicated `subscription.past_due` event.
  A generic `subscription.updated` carrying `past_due` is `unknown`,
  whichever envelope arrives first; a healthy update (`active`, `trialing`) is
  `subscription.renewed`.
- Paddle has no `expired` state (statuses `active | trialing | past_due |
  paused | canceled`): a subscription that ends arrives as
  `subscription.canceled`, and `subscription.expired` never fires for a
  Paddle-bound object.
- `SubscriptionAction` stages are `subscribe`, `cancelSubscription` and
  `refresh`; there is no webhook-driven stage.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
