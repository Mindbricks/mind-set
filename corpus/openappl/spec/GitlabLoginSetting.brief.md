# GitlabLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [GitlabLoginSetting.md](./GitlabLoginSetting.md) · Ontology: [GitlabLoginSetting in Part 1](../ontology/GitlabLoginSetting.md)

Configuration for GitLab OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useGitlabLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable GitLab OAuth login. |
| `configuration` | [`GitlabLoginConfig`](./GitlabLoginConfig.brief.md) | no |  |  | The configuration object for GitLab OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
