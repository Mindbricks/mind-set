---
title: "Payment providers: PayPal"
---

# PayPal

The PayPal rules of the payment provider family. The family rules on
[Payment providers: behaviour rules](../payment.md) apply to every brand and are not
repeated here.

One-time (Orders v2), subscriptions, refunds, marketplace (Payouts API and
Partner Referrals) and disputes. PayPal and Mangopay are the most
surface-complete adapters.

## Capabilities

`supportsProration: false` (billing-plan changes do not proration-credit);
`supportsSavedCards: true` (Vault v3); `supportsDefaultCard: false` (Vault has
no per-customer default; the stored `isDefault` is the source of truth);
`supportsConnectedKYC: true` (Partner Referrals action link);
`subscriptionSemantics: "hosted"` (activation through a buyer-approval link,
PayPal drives the cycle after that); `webhookStyle: "cert"`. Everything else
true except `isMerchantOfRecord`.

## Webhook verification

- The local check is only a probe: `webhookId` configured, the five
  `PayPal-Transmission-*` / `PayPal-Cert-Url` / `PayPal-Auth-Algo` headers
  present, the body JSON. It authenticates nothing.
- The route and `VerifyWebhookAction` always then call PayPal's
  `/v1/notifications/verify-webhook-signature` with the configured
  `webhookId`, the inbound headers and body. The event is accepted only when
  PayPal answers `SUCCESS`; a failed, unreachable or throwing check is `401`
  and nothing is parsed or stored. Expect more latency than an HMAC check.
- Event names (`PAYMENT.CAPTURE.COMPLETED`, `BILLING.SUBSCRIPTION.CANCELLED`,
  `CUSTOMER.DISPUTE.CREATED`, ...) normalise into the taxonomy.

## Refund attribution

A v2 refund report (`PAYMENT.CAPTURE.REFUNDED` / `.REVERSED`,
`PAYMENT.REFUND.COMPLETED` / `.FAILED`) is attributed to the PayPal ORDER
(the id the ticket and its refunds are stored under), never to the capture
its `rel: up` link names. The refund's
`supplementary_data.related_ids.order_id` is used when present; otherwise the
event is stored as an id-only stub and hydrated by reading the capture for its
order before the refund lifecycle runs. A capture that names no order is
refused (`502`). A v1 Sale refund (`PAYMENT.SALE.REFUNDED` / `.REVERSED`)
carries no order and keeps its previous mapping.

## One-time flow: who captures

- Every order is created with `intent: "CAPTURE"`; the approval link is
  exposed as `redirectToUrl` while the order is `CREATED` or
  `PAYER_ACTION_REQUIRED`. PayPal returns the buyer to the start's
  `return_url` (the app's page, not a service route).
- An approved order is not paid. The refresh only reads it (an approved order
  still reads `started`), and `CHECKOUT.ORDER.APPROVED` normalises to
  `payment.authorized`, leaving the ticket `started`. An order the buyer never
  approves is never captured.
- The capture is a `PaymentAction` stage `complete`, authored as ONE session
  Business API called by the return page with the buyer's session: `401
  LOGIN_REQUIRED` without it, `403 NOT_OWNER` for another buyer. It must
  declare the PayPal order id as a caller-supplied parameter named
  `paymentId` (or `providerIntentId`), else every call fails and validation
  warns `PAYMENT_STAGE_NO_INTENT_ID_PARAM`. The id is the start answer's
  `paymentId` and is also on the order's ticket.
- The capture records the ticket and runs `afterPaymentCaptured`; the answer's
  `statusLiteral` is `success` or `amount_mismatch`. The later
  `PAYMENT.CAPTURE.COMPLETED` or `CHECKOUT.ORDER.COMPLETED` webhook names the
  same order and runs nothing a second time.

## Amounts

Orders v2 takes amounts as strings in major units; the adapter formats them.

## Operations

Environment variables, console configuration, webhook registration and the
go-live checklist are operations of a compiler and are not part of the
language; see the documentation of your compiler for them.

For the Genesis compiler, these operations (environment variables, console configuration, credential setup, webhook registration and the go-live checklist) are in the `genesis-set` package, which installs next to mind-set.
