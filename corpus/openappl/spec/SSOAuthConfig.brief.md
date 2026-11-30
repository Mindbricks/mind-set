# SSOAuthConfig (brief)

**Level:** `subsection` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [SSOAuthConfig.md](./SSOAuthConfig.md) · Ontology: [SSOAuthConfig in Part 1](../ontology/SSOAuthConfig.md)

Retained external identity provider settings for the unavailable SSO feature.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `ssoName` | `String` | yes |  |  | A human-readable name to identify this SSO provider in your project (e.g., 'corporateSSO' or 'okta'). |
| `tokenPeriodInMinutes` | `Integer` | no | `15` |  | Retained token period setting in minutes. |
| `emailPropertyInProfile` | `String` | no | `"email"` |  | Declared SSO profile property for a user's email address. |
| `userNamePropertyInProfile` | `String` | no | `"name"` |  | Declared SSO profile property for a user's display name. |
| `ssoUserIdPropertyInProfile` | `String` | no | `"sub"` |  | Declared SSO profile property for a provider user identifier. |
| `ssoServerSettings` | [`SSOServerSettings`](./SSOServerSettings.brief.md) | yes |  |  | Declared SSO provider endpoints and client credentials. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DOT_PATH`

Messages and fixes: the full page.
