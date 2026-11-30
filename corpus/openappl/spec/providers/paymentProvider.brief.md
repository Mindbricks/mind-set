# Provider catalog: paymentProvider (brief)

Full page: [paymentProvider.md](./paymentProvider.md)

Entries of this family are written with [`PaymentProvider`](../PaymentProvider.brief.md); the keys below are what an entry's `configuration` takes, per `provider` brand.

**Behaviour rules:** what every compiler must do for this family beyond the keys (webhook signatures, field rules, documented quirks) is in [paymentProvider behaviour](../../guides/providers/payment.md).

## Environment names

| Prefix | Key style |
| --- | --- |
| `PAYMENT_PROVIDER` | `upperSnake` |

## Brands

| Brand | Keys | Required | Secret |
| --- | --- | --- | --- |
| [`stripe`](#stripe) | 14 | 2 | 1 |
| [`paypal`](#paypal) | 6 | 4 | 1 |
| [`iyzico`](#iyzico) | 14 | 3 | 3 |
| [`adyen`](#adyen) | 7 | 5 | 2 |
| [`paddle`](#paddle) | 6 | 4 | 2 |
| [`lemonsqueezy`](#lemonsqueezy) | 5 | 3 | 3 |
| [`mangopay`](#mangopay) | 6 | 5 | 1 |
| [`custom`](#custom) | 5 | 1 | 2 |

## Credentials

| Entry | Value |
| --- | --- |
| `overlayFamily` | payment |
| `credentialSets` | true |
| `credentialModes` | ["auto","sandbox","live","mock"] |
| `mockCredentialMode` | allowed |
| `mockBrand` |  |
| `liveDetection` | keyMode |
| `credentialScopes` | ["saas"] |
| `scopeField` |  |
| `note` | `liveDetection: keyMode` reads each brand's `__keyMode` row; the build finding `liveCredentials` (action `moveProviderCredentialsToLive`) fires only for a value |

## Live and test key detection

| Entry | detection | keyPrefixes | note | environmentKey | liveValues | testValues | environmentDefault | urlKey | sandboxMarkers | liveMarkers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `stripe` | key-prefix | {"secretKey":{"live":["sk_live_","rk_live_"],"test":["sk_test_","rk_test_"]},"publishableKey":{"live":["pk_live_"],"test":["pk_test_"]}} | Stripe encodes the mode in every key: sk_/pk_ test vs live, plus rk_ restricted keys. |  |  |  |  |  |  |  |
| `paypal` | environment-field |  | PayPal client id/secret carry no mode marker; the adapter picks api-m.paypal.com vs api-m.sandbox.paypal.com from the `environment` config key, defaulting | environment | ["live"] | ["sandbox"] | sandbox |  |  |  |
| `iyzico` | base-url |  | iyzico keys carry no mode marker; the sandbox and live accounts differ only by host (sandbox-api.iyzipay.com vs api.iyzipay.com). |  |  |  |  | baseUrl | ["sandbox-api.iyzipay.com","sandbox"] | ["api.iyzipay.com"] |
| `adyen` | environment-field |  | Adyen's `environment` enum is test/live and the factory defaults it to test (the direction that cannot move real money). | environment | ["live"] | ["test"] | test |  |  |  |
| `paddle` | environment-field |  | Paddle's `environment` enum is sandbox/live and the factory defaults it to sandbox; the API key itself carries no mode marker the framework can rely on. | environment | ["live"] | ["sandbox"] | sandbox |  |  |  |
| `lemonsqueezy` | none |  | The API key is a JWT with no mode marker, and test mode is a per-store dashboard toggle invisible to the credential - nothing in the entry's configuration |  |  |  |  |  |  |  |
| `mangopay` | base-url |  | Every Mangopay API URL is built from baseUrl, so a recognised host decides: api.mangopay.com (and its api-mtls. twin) is live, api.sandbox.mangopay.com is test | environment | ["production"] | ["sandbox"] |  | baseUrl | ["api.sandbox.mangopay.com","api-mtls.sandbox.mangopay.com"] | ["api.mangopay.com","api-mtls.mangopay.com"] |
| `custom` | none |  | Bring-your-own gateway: the project registers the adapter, so the framework cannot read a mode off an arbitrary credential shape. |  |  |  |  |  |  |  |

## Webhook provisioning

| Entry | provisioning | shipped | verifiesWith | note |
| --- | --- | --- | --- | --- |
| `stripe` | api-returns-secret | true | webhookSecret | POST /v1/webhook_endpoints returns the signing secret (whsec_*) ONLY in the creation response - never readable again, only rotatable. createWebhookEndpoint |
| `adyen` | api-returns-secret | false | hmacKey | Adyen's Management API creates a standard webhook and generates its HMAC key, so this brand CAN self-provision - but the adapter implements no creation call, so |
| `paypal` | api-no-secret | false | webhookId | POST /v1/notifications/webhooks creates the webhook and returns its id, but PayPal issues NO signing secret at all: verifyWebhookAsync posts the event back |
| `paddle` | api-returns-secret | false | webhookSecretKey | The adapter verifies the Paddle-Signature h1 HMAC with the notification destination's secret key. |
| `lemonsqueezy` | panel-only | false | signingSecret | The author CHOOSES the signing secret when creating the webhook in the Lemon Squeezy dashboard, and the adapter requires it to construct - so there is no secret |
| `iyzico` | panel-only | false | secretKey | iyzico webhook verification uses the configured API secretKey; there is no separate signing key to capture. |
| `mangopay` | api-no-secret | false |  | Mangopay hooks are unsigned GET requests (EventType, RessourceId, Date) and no signing secret exists. |

## Subscription plan id origin

| Entry | origin | shape | note | adoption | adoptionNote |
| --- | --- | --- | --- | --- | --- |
| `stripe` | provider-generated | price_* | createPlanImpl creates a Product then a recurring Price and returns `price.id`. | list-and-adopt | listPlans walks GET /v1/prices (recurring, active, product expanded); the product metadata carries the identity stamp - and the `code` key createPlanImpl has |
| `paypal` | provider-generated | P-* | createPlanImpl creates a catalog Product then POST /v1/billing/plans and returns the plan `id` PayPal assigned. | create-only | No listPlans implemented; GET /v1/billing/plans exists but the adapter does not walk it yet, so a cleared providerPlanId re-mints and the orphan is cleaned |
| `iyzico` | provider-generated | opaque reference code | createPlanImpl creates the product then the pricing plan and reads `pricingPlanReferenceCode` BACK from iyzico; the create call sends no reference of its own. | create-only | No listPlans implemented and the pricing-plan objects carry no caller metadata to stamp, so an orphaned plan is recognised by name in the iyzico panel only. |
| `adyen` | caller-chosen | the plan code | Adyen has no plan object at all; createPlanImpl echoes `input.code` and the synthetic subscription id is `shopperReference:planCode`. | create-only | Nothing to adopt: there IS no vendor-side plan object, so a re-run mints nothing and duplicates are impossible for this brand by construction. |
| `paddle` | provider-generated | pri_* | createPlanImpl creates a Product then a Price and returns `price.id`. | create-only | No listPlans implemented; Paddle products carry custom_data the stamp could live in, which makes this brand the first list-and-adopt follow-up. |
| `lemonsqueezy` | caller-chosen | variant id, else the plan code | Variants are dashboard-managed; createPlanImpl returns `metadata.variantId` when the designer supplied one and otherwise echoes `input.code`. | create-only | Variants are dashboard-managed and createPlanImpl mints no vendor object, so there is nothing for a sweep to duplicate or adopt. |
| `mangopay` | unsupported |  | No createPlanImpl - the adapter inherits the base, which throws CapabilityLimitedError. |  |  |
| `custom` | unknown |  | Bring-your-own adapter: the project registers it, so the framework cannot state the origin. |  |  |

## stripe

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `secretKey` | string | yes | yes |  |  | Stripe secret key (sk_...). |
| `publishableKey` | string |  | yes |  |  | Stripe publishable key (pk_..., browser-safe). |
| `connectClientId` | string |  |  |  |  | Connect client id (marketplace). |
| `apiVersion` | string |  |  |  |  | Pinned Stripe API version. |
| `kycReturnUrl` | string |  |  |  |  | Return URL after Connect onboarding completes. |
| `allowLiveInPreview` | boolean |  |  |  |  | Operator escape hatch for the live-key guard: set to true to let a detected LIVE-mode credential construct the real adapter on a non-prod deployment. |
| `kycRefreshUrl` | string |  |  |  |  | Refresh URL when the onboarding link expires (falls back to kycReturnUrl). |
| `honourRadarReview` | boolean |  |  | `true` |  | Honour Stripe Radar reviews (default true, also when unset). |
| `newCardThreeDSThreshold` | number |  |  |  |  | New cards (the Payment Element, where the browser confirms the PaymentIntent, and a fresh browser token pm_ the server confirms): at or above this amount (major |
| `savedCardThreeDSMode` | enum |  |  |  | `threshold`, `verifyOnce` | Saved-card 3-D Secure model on Stripe, server configuration only. 'threshold': a charge on a stored card (a pm_ attached to the charge's customer) at or above |
| `savedCardThreeDSThreshold` | number |  |  |  |  | The amount (major units of the charge currency) from which a saved-card charge is forced through 3-D Secure on Stripe; inclusive. |
| `threeDSRequestLevel` | enum |  |  | `any` | `any`, `challenge` | The request_three_d_secure value a forced Stripe charge carries: 'any' (default; 3-D Secure runs, a frictionless authentication is allowed) or 'challenge' |
| `threeDSThresholdCurrency` | string |  |  |  |  | Optional ISO 4217 currency of the Stripe 3-D Secure thresholds (e.g. EUR). |
| `savedCardOffSession` | enum |  |  | `never` | `never`, `verified` | Off-session (merchant-initiated) charging of a verified stored card on Stripe, server configuration only. 'never' (default, also when unset): no charge is ever |

## paypal

| Key | Type | Secret | Required | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `clientId` | string |  | yes |  | PayPal client id. |
| `clientSecret` | string | yes | yes |  | PayPal client secret. |
| `webhookId` | string |  | yes |  | PayPal webhook id. |
| `environment` | enum |  | yes | `sandbox`, `live` | PayPal environment. |
| `partnerAttributionId` | string |  |  |  | Partner attribution id (marketplace). |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.

## iyzico

| Key | Type | Secret | Required | Default | Allowed values | Notes | Description |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  |  |  | iyzico API key. |
| `secretKey` | string | yes | yes |  |  |  | iyzico secret key. |
| `merchantId` | string | yes |  |  |  | languages: dotnet, java, nodejs, python | Private merchant id required to verify subscription V3 webhooks. |
| `baseUrl` | string |  | yes |  |  |  | iyzico base URL (sandbox or live). |
| `subMerchantPrefix` | string |  |  |  |  |  | Optional, marketplace only. |
| `savedCardThreeDSMode` | enum |  |  |  | `verifyOnce`, `threshold` |  | Saved-card 3-D Secure model, server configuration only (the client can never choose it). 'verifyOnce': the FIRST charge on a saved card goes through 3-D Secure |
| `savedCardThreeDSThreshold` | number |  |  |  |  |  | With savedCardThreeDSMode 'threshold' only: the charge amount (major units of the charge currency, e.g. 500 for 500.00 TRY) from which a saved-card charge goes |
| `newCardThreeDSThreshold` | number |  |  |  |  |  | New cards (the hosted Checkout Form, every iyzico charge without a saved card): at or above this amount (major units of the charge currency) the form is opened |
| `directCardEntry` | boolean |  |  |  |  | languages: nodejs, python | Lets the project's OWN frontend take a new card and the service send it to iyzico, instead of iyzico's hosted Checkout Form. |
| `marketplaceActive` | boolean |  |  |  |  | languages: nodejs | The iyzico merchant account is MARKETPLACE-activated (sub-merchants enabled). iyzico then requires a subMerchantKey and subMerchantPrice on every PRODUCT basket |
| `ownSaleStrategy` | enum |  |  |  | `listing`, `ownSubMerchant` | languages: nodejs | With marketplaceActive true only: how the platform's OWN sales (a start whose order row names no seller) are sent to the marketplace account. 'listing' (the |
| `ownSubMerchantKey` | string |  |  |  |  | languages: nodejs | With ownSaleStrategy 'ownSubMerchant' only: the subMerchantKey iyzico answered when the operator's own sub-merchant was created (POST /onboarding/submerchant |
| `subscriptionMode` | enum |  |  | `hosted` | `hosted`, `tokenized` | languages: nodejs, python | Who drives the subscription cycle of this iyzico entry, server configuration only. 'hosted' (the default, also for an absent or unknown value): iyzico's v2 |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.

## adyen

| Key | Type | Secret | Required | Allowed values | Notes | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  |  | Adyen API key. |
| `merchantAccount` | string |  | yes |  |  | Adyen merchant account. |
| `hmacKey` | string | yes | yes |  | required for webhook | Adyen webhook HMAC key. |
| `clientKey` | string |  | yes |  |  | Adyen client key (browser-safe). |
| `environment` | enum |  | yes | `test`, `live` |  | Adyen environment: 'test' calls the *-test.adyen.com hosts, 'live' the live hosts (with liveEndpointUrlPrefix). |
| `liveEndpointUrlPrefix` | string |  |  |  |  | Live endpoint URL prefix (required when environment=live). |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.

## paddle

| Key | Type | Secret | Required | Allowed values | Notes | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `vendorId` | string |  | yes |  |  | Paddle vendor id. |
| `apiKey` | string | yes | yes |  |  | Paddle API key. |
| `webhookSecretKey` | string | yes | yes |  | required for webhook; languages: nodejs, dotnet, python | Paddle Billing notification destination secret key (pdl_ntfset_...), from Paddle > Developer tools > Notifications > (destination) > Secret key. verifyWebhook |
| `environment` | enum |  | yes | `sandbox`, `live` |  | Paddle environment: 'sandbox' calls sandbox-api.paddle.com, 'live' calls api.paddle.com. |
| `priceMode` | enum |  |  | `auto`, `explicit` |  | Price resolution mode. |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.

## lemonsqueezy

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes | Lemon Squeezy API key. |
| `webhookSecret` | string | yes |  | OPTIONAL. |
| `storeId` | string |  | yes | Store id. |
| `signingSecret` | string | yes | yes | THE webhook verification key: verifyWebhook computes HMAC-SHA256(rawBody, signingSecret) and constant-time-compares it to the X-Signature header. |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.

## mangopay

| Key | Type | Secret | Required | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `clientId` | string |  | yes |  | Mangopay client id. |
| `apiKey` | string | yes | yes |  | Mangopay API key. |
| `baseUrl` | string |  | yes |  | Mangopay API base URL: https://api.sandbox.mangopay.com (sandbox) or https://api.mangopay.com (production); the api-mtls. hosts are their mTLS twins. |
| `environment` | enum |  | yes | `sandbox`, `production` | Mangopay environment. |
| `payInDefaultReturnUrl` | string |  | yes |  | Default pay-in return URL — the fallback redirect after a hosted CardWebPayIn. |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.

## custom

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `baseUrl` | string |  | yes | Custom gateway base URL. |
| `apiKey` | string | yes |  | Optional API key. |
| `webhookSecret` | string | yes |  | Optional webhook secret. |
| `capabilitiesOverride` | json |  |  | Explicit capabilities JSON (escape hatch). |

Same rows as under [stripe](#stripe): `allowLiveInPreview`.
