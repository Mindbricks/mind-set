# AppleLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [AppleLoginSetting.md](./AppleLoginSetting.md) · Ontology: [AppleLoginSetting in Part 1](../ontology/AppleLoginSetting.md)

Configuration for Apple Sign In with Apple.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useAppleLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable Apple OAuth login. |
| `configuration` | [`AppleLoginConfig`](./AppleLoginConfig.brief.md) | no |  |  | The configuration object for Apple OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
