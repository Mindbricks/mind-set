# AuthBasics (brief)

**Level:** `chapter` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [AuthBasics.md](./AuthBasics.md) · Ontology: [AuthBasics in Part 1](../ontology/AuthBasics.md)

Defines the fundamental authentication configuration for the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `documentation` | [`ModuleDocumentation`](./ModuleDocumentation.brief.md) | no |  |  | Module-level UX prompt and freeform description for auth login, registration, verification and password-reset interfaces. |
| `JWTAuthentication` | [`JWTAuth`](./JWTAuth.brief.md) | no |  |  | Configuration for JWT-based authentication, where the project issues and verifies its own JSON Web Tokens. |
| `ssoAuthentication` | [`SSOAuth`](./SSOAuth.brief.md) | no |  |  | Retained Single Sign-On (SSO) configuration. |
| `apiKeyAuthentication` | [`APIKeyAuth`](./APIKeyAuth.brief.md) | no |  |  | Enables API key-based authentication for accessing the project's services. |
| `refreshTokenSettings` | [`RefreshTokenSettings`](./RefreshTokenSettings.brief.md) | no |  |  | Opt-in refresh-token support. |
| `httpSettings` | [`AuthHttpSettings`](./AuthHttpSettings.brief.md) | no |  |  | Defines the HTTP configuration of the auth service. |
| `cookieSettings` | [`CookieSettings`](./CookieSettings.brief.md) | no |  |  | Use these settings to arrange the allowed domains of your application's session cookie. |

## Constraints

No rule beyond the property types is attributed to this pattern.
