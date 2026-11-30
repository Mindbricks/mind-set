# LinkedinLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [LinkedinLoginSetting.md](./LinkedinLoginSetting.md) · Ontology: [LinkedinLoginSetting in Part 1](../ontology/LinkedinLoginSetting.md)

Configuration for LinkedIn OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useLinkedinLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable LinkedIn OAuth login. |
| `configuration` | [`LinkedinLoginConfig`](./LinkedinLoginConfig.brief.md) | no |  |  | The configuration object for LinkedIn OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
