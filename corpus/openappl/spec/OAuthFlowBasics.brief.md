# OAuthFlowBasics (brief)

**Level:** `section` · **Family:** [OAuthFlow](../ontology/families.md#oauthflow) (domain `Service`)

Full page: [OAuthFlowBasics.md](./OAuthFlowBasics.md) · Ontology: [OAuthFlowBasics in Part 1](../ontology/OAuthFlowBasics.md)

Identity and transport of one OAuth flow: the provider it binds to, the requested scopes, the start/callback route shape, the completion Kafka topic, and whether an unknown identity may register.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | The OAuth provider key — one of google, apple, facebook, microsoft, github, gitlab, linkedin. |
| `scopes` | `String` | no |  |  | Optional space- or comma-separated scope override. |
| `startPath` | `String` | no |  |  | REST path of the start route that redirects to the provider (e.g. '/auth/google'). |
| `callbackPath` | `String` | no |  |  | REST path the provider redirects back to (e.g. '/auth/google/callback'). |
| `callbackMethod` | `HTTPRequestMethods` | no | `"GET"` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` | HTTP method of the callback route. |
| `completeKafkaTopic` | `String` | no |  |  | Topic the callback publishes the OAuth completion event to (the normalized profile + outcome). |
| `allowRegister` | `Boolean` | no | `true` |  | When true (default), an OAuth login for an unknown email flags a needs-registration result the portal can complete; when false, unknown users are rejected. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this flow counts the profile email as verified: 'providerSignal' (default, the runtime's per-provider verification signal) |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `UNKNOWN_OAUTH_PROVIDER`

Messages and fixes: the full page.
