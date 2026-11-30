# KycOnboardingConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [KycOnboardingConfig.md](./KycOnboardingConfig.md) · Ontology: [KycOnboardingConfig in Part 1](../ontology/KycOnboardingConfig.md)

Per-provider marketplace KYC onboarding configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `kycMode` | `KycMode` | no |  | `hosted-url`, `hosted-stepwise`, `document-api`, `partner-referrals`, `none` | Discriminator for the onboarding flow shape. |
| `returnUrlTemplate` | `String` | no |  |  | (hosted-url / partner-referrals) URL template the provider redirects to after onboarding completes (a page of YOUR app). |
| `steps` | `String`[] | no |  |  | (hosted-stepwise) Ordered list of onboarding steps the provider walks an operator through (e.g. ['basic','iban','identity','contract'] for iyzico sub-merchant |
| `dashboardDeepLinkTemplate` | `String` | no |  |  | (hosted-stepwise) URL template the panel deep-links operators to - a PROVIDER dashboard, so `{accountId}` and `{providerAccountId}` both resolve |
| `documentTypes` | `String`[] | no |  |  | (document-api) Ordered list of KYC document types the provider needs (e.g. ['IDENTITY_PROOF','ADDRESS_PROOF','ARTICLES_OF_ASSOCIATION'] for Mangopay LegalUser). |
| `merchantDashboardUrl` | `String` | no |  |  | (document-api) Merchant-side dashboard URL the panel deep-links operators to. |
| `partnerAttributionId` | `String` | no |  |  | (partner-referrals) Optional partner attribution id forwarded on the Partner Referrals create call. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
