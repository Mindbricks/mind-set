# SocialLoginProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [SocialLoginProvider.md](./SocialLoginProvider.md) · Ontology: [SocialLoginProvider in Part 1](../ontology/SocialLoginProvider.md)

One social login provider: the brand, its OAuth client credentials and when the email it returns counts as verified.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique entry name within the project (a codeName), conventionally the brand itself (`google`). |
| `provider` | `SocialLoginProviderType` | no | `"google"` | `google`, `apple`, `facebook`, `microsoft`, `linkedin`, `gitlab`, `github` | The social login brand. |
| `configuration` | [`SocialLoginProviderConfig`](./SocialLoginProviderConfig.brief.md) | no |  |  | OAuth client credentials (SocialLoginProviderConfig); only the fields of the selected brand are read. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
