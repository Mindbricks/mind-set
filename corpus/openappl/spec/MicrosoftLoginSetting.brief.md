# MicrosoftLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [MicrosoftLoginSetting.md](./MicrosoftLoginSetting.md) · Ontology: [MicrosoftLoginSetting in Part 1](../ontology/MicrosoftLoginSetting.md)

Configuration for Microsoft Azure AD / Microsoft Entra ID OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useMicrosoftLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable Microsoft OAuth login. |
| `configuration` | [`MicrosoftLoginConfig`](./MicrosoftLoginConfig.brief.md) | no |  |  | The configuration object for Microsoft OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
