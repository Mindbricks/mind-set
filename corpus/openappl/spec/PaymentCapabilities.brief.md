# PaymentCapabilities (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [PaymentCapabilities.md](./PaymentCapabilities.md) · Ontology: [PaymentCapabilities in Part 1](../ontology/PaymentCapabilities.md)

Per-entry capability flags for a PaymentProvider.

### Per-provider capability defaults

| Capability | stripe | paypal | iyzico | adyen | paddle | lemonsqueezy | mangopay | custom |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `supportsOneTime` | true | true | true | true | true | true | true | true |
| `supportsRefundsFull` | true | true | true | true | true | true | true | false |
| `supportsRefundsPartial` | true | true | true | true | true | true | true | false |
| `supportsSubscriptions` | true | true | true | true | true | true | false | false |
| `supportsProration` | true | false | false | true | true | true | false | false |
| `supportsMarketplace` | true | true | true | true | false | false | true | false |
| `supportsConnectedKYC` | true | true | false | true | false | false | true | false |
| `supportsDisputes` | true | true | true | true | true | false | true | false |
| `supportsSavedCards` | true | true | true | true | true | true | true | false |
| `supportsApplePayGooglePay` | true | true | false | true | true | true | false | false |
| `supports3DSecure` | true | true | true | true | true | true | true | false |
| `isMerchantOfRecord` | false | false | false | false | true | true | false | false |
| default KYC mode | `hosted-url` | `partner-referrals` | `hosted-stepwise` | `hosted-stepwise` | `none` | `none` | `document-api` | `none` |
| default payout cadence | `provider_driven` | `on_demand` | `provider_driven` | `provider_driven` | `on_demand` | `on_demand` | `on_demand` | `on_demand` |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportsOneTime` | `Boolean` | no |  |  | Provider can charge a single payment (createPaymentIntent + capture). |
| `supportsRefundsFull` | `Boolean` | no |  |  | Provider supports full refunds of a captured payment. |
| `supportsRefundsPartial` | `Boolean` | no |  |  | Provider supports partial refunds. |
| `supportsSubscriptions` | `Boolean` | no |  |  | Provider supports recurring subscriptions (plans, renewals, cancellations). |
| `supportsProration` | `Boolean` | no |  |  | Provider supports proration on plan changes (upgrade / downgrade mid-period). |
| `supportsMarketplace` | `Boolean` | no |  |  | Provider supports marketplace flows (connected accounts, transfers, payouts to sub-merchants). |
| `supportsConnectedKYC` | `Boolean` | no |  |  | Provider exposes a hosted KYC flow for connected accounts. |
| `supportsDisputes` | `Boolean` | no |  |  | Provider emits dispute / chargeback events on its webhook and accepts evidence submissions. |
| `supportsSavedCards` | `Boolean` | no |  |  | Provider supports tokenized payment methods that can be saved on a customer and re-used. |
| `supportsApplePayGooglePay` | `Boolean` | no |  |  | Provider's hosted fields / SDK support Apple Pay and Google Pay wallets. |
| `supports3DSecure` | `Boolean` | no |  |  | Provider supports 3-D Secure / SCA-compliant authentication for card payments. |
| `isMerchantOfRecord` | `Boolean` | no |  |  | Provider acts as merchant of record (handles tax collection, remittance, and compliance — e.g. Paddle, Lemon Squeezy). |
| `webhookStyle` | `PaymentWebhookStyle` | no |  | `hmac`, `rsa-pub`, `cert`, `signature`, `refetch` | Signature verification style used by this provider's webhooks. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
