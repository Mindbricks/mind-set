# GoogleLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [GoogleLoginSetting.md](./GoogleLoginSetting.md) · Ontology: [GoogleLoginSetting in Part 1](../ontology/GoogleLoginSetting.md)

Configuration for Google OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useGoogleLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable Google OAuth login. |
| `configuration` | [`GoogleLoginConfig`](./GoogleLoginConfig.brief.md) | no |  |  | The configuration object for Google OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
