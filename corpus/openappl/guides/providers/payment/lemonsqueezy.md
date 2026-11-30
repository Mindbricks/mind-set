---
title: "Payment providers: Lemon Squeezy"
---

# Lemon Squeezy

The Lemon Squeezy rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

Merchant of record for SaaS billing, narrower than Stripe: no marketplace, no
dispute API, no payouts or transfers.

## Capabilities

`isMerchantOfRecord: true`; `subscriptionSemantics: "checkout-driven"`;
`supportsDisputes`, `supportsMarketplace`, `supportsConnectedKYC`,
`supportsDefaultCard` false; `webhookStyle: "signature"`. The card is vaulted
by the provider: attach, detach and list are all off (the generic add and
delete routes are `400 CapabilityLimitedError`, list is never called,
`setDefault` is a quiet no-op). Confirm and capture are no-ops (the hosted
checkout auto-confirms). Dispute and marketplace calls throw
`CapabilityLimitedError`.

## Webhook signature

ONE key signs a delivery: `signingSecret`. The `X-Signature` header is
compared in constant time with `HMAC-SHA256(rawBody, signingSecret)`.
`signingSecret` is required to construct, so a live adapter can always
verify. `webhookSecret` (the secret quoted when registering a webhook
subscription) verifies nothing; no code path reads it, it is optional and is
not webhook-scoped.

## Subscriptions are checkout-driven

A subscription cannot be created programmatically: the customer completes a
hosted checkout and the provider emits `subscription_created`. No
`SubscriptionAction` stage creates one (its stages are `subscribe`,
`cancelSubscription`, `refresh`; none is webhook-driven).

## Event mapping

- `meta.event_name` (`order_created`, `subscription_created`,
  `subscription_payment_success`, `order_refunded`, ...) maps to normalised
  events; renewal payment events normalise to `invoice.*`.
- `subscription_updated` / `subscription_plan_changed` are read by
  `attributes.status`: `past_due` (retrying) and `unpaid` (retries exhausted)
  -> `subscription.past_due`; `active`, `on_trial` -> `subscription.renewed`;
  everything else -> `unknown`. The dedicated `subscription_paused`,
  `subscription_cancelled`, `subscription_expired` events drive those
  transitions exactly once in either arrival order;
  `subscription_payment_failed` -> `subscription.payment_failed`. One failed
  renewal therefore typically runs both `afterSubscriptionPastDue` and
  `afterSubscriptionPaymentFailed`, once each.

## One-time payments

- The start creates a hosted checkout for the order amount (`custom_price`,
  in cents), the start's `return_url` as the redirect URL, the order id in the
  checkout's custom data. A variant id is required: the start's
  `paymentMethodId` is read as the variant (not a payment instrument, so no
  ownership proof applies), else `metadata.variantId` (on the generated start
  route `metadata` is the persisted order row, so an order column `variantId`
  works).
- The answer: `requires_redirect: true`, `redirectToUrl` = the checkout URL,
  `paymentId` = the checkout id.
- A signature-verified `order_created` normalises to `payment.captured`; it
  carries the service's order id in `meta.custom_data.orderId` and the vendor
  order id in `data.id` (`attributes.identifier` is NOT the service's order
  id). For the same provider and active checkout ticket the intent machine
  checks the captured amount, records `metadata.lemonSqueezyOrderId` and binds
  the ticket to the vendor order before the lifecycle runs. The start records
  `metadata.lemonSqueezyCheckoutId`.
- Before the vendor order id is recorded, a refresh answers from the ticket
  without a vendor request and a repeated start stays pending; afterwards a
  refresh reads the recorded vendor order. It never reads an order by the
  checkout id or guesses a lookup endpoint.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
