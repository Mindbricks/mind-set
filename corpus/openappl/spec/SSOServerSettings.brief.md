# SSOServerSettings (brief)

**Level:** `subsection` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [SSOServerSettings.md](./SSOServerSettings.md) · Ontology: [SSOServerSettings in Part 1](../ontology/SSOServerSettings.md)

Retained endpoint and credential settings for the unavailable SSO feature.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `tokenHost` | `String` | yes |  |  | Declared SSO provider base URL. |
| `authPath` | `String` | yes |  |  | The relative path to initiate user authorization on the SSO provider (e.g., /oauth2/authorize). |
| `tokenPath` | `String` | yes |  |  | The relative path to request access tokens from the SSO provider (e.g., /oauth2/token). |
| `userInfoPath` | `String` | yes |  |  | Declared SSO provider user-profile request path. |
| `logoutPath` | `String` | yes |  |  | Declared SSO provider logout path. |
| `redirectUrl` | `String` | yes |  |  | The full callback URL of the client application to which the SSO provider will redirect after login. |
| `clientId` | `String` | yes |  |  | The client identifier issued to your application by the SSO provider. |
| `clientSecret` | `String` | yes |  |  | The secret associated with the client ID, used to authenticate your application with the SSO provider when exchanging tokens. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_URL`, `INVALID_URL_PATH`

Messages and fixes: the full page.
