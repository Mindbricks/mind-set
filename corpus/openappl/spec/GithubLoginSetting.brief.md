# GithubLoginSetting (brief)

**Level:** `section` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [GithubLoginSetting.md](./GithubLoginSetting.md) · Ontology: [GithubLoginSetting in Part 1](../ontology/GithubLoginSetting.md)

Configuration for GitHub OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useGithubLogin` | `Boolean` | no | `false` |  | A boolean value to enable or disable GitHub OAuth login. |
| `configuration` | [`GithubLoginConfig`](./GithubLoginConfig.brief.md) | no |  |  | The configuration object for GitHub OAuth login. |
| `emailVerification` | `SocialEmailVerification` | no | `"providerSignal"` | `providerSignal`, `requireVerification`, `trusted` | When a sign-in through this provider counts the returned email as verified: 'providerSignal' (default, the provider's own verification signal) |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
