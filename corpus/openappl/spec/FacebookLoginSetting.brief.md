# FacebookLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [FacebookLoginSetting.md](./FacebookLoginSetting.md) · Ontology: [FacebookLoginSetting in Part 1](../ontology/FacebookLoginSetting.md)

Configuration for Facebook OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useFacebookLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable Facebook OAuth login. |
| `configuration` | [`FacebookLoginConfig`](./FacebookLoginConfig.brief.md) | no |  |  | The configuration object for Facebook OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
