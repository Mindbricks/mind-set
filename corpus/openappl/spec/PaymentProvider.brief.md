# PaymentProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [PaymentProvider.md](./PaymentProvider.md) · Ontology: [PaymentProvider in Part 1](../ontology/PaymentProvider.md)

A named payment provider configuration.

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
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `PaymentProviderType` | no | `"stripe"` | `stripe`, `paypal`, `iyzico`, `adyen`, `paddle`, `lemonsqueezy`, `mangopay`, `custom` | The backend provider implementation. |
| `capabilities` | [`PaymentCapabilities`](./PaymentCapabilities.brief.md) | no |  |  | Per-entry capability flags. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of provider-specific credentials and settings. |
| `kycOnboarding` | [`KycOnboardingConfig`](./KycOnboardingConfig.brief.md) | no |  |  | Marketplace KYC onboarding configuration. |
| `payoutCadence` | [`PayoutCadenceConfig`](./PayoutCadenceConfig.brief.md) | no |  |  | Payout scheduling + reserve configuration. |
| `webhookOwnerService` | `String` | no |  |  | The service that receives this entry's provider webhooks when the payment patterns of MORE THAN ONE service bind the entry (a commerce service selling tickets |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `UNIQUE_PAYMENT_PROVIDER_NAME`

Messages and fixes: the full page.
