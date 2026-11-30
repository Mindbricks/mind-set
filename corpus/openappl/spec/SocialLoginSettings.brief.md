# SocialLoginSettings (brief)

**Level:** `chapter` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [SocialLoginSettings.md](./SocialLoginSettings.md) · Ontology: [SocialLoginSettings in Part 1](../ontology/SocialLoginSettings.md)

Configuration for enabling social login support within the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `google` | [`GoogleLoginSetting`](./GoogleLoginSetting.brief.md) | no |  |  | Settings for enabling Google OAuth login and optional user registration. |
| `apple` | [`AppleLoginSetting`](./AppleLoginSetting.brief.md) | no |  |  | Settings for enabling Apple OAuth login and optional user registration. |
| `facebook` | [`FacebookLoginSetting`](./FacebookLoginSetting.brief.md) | no |  |  | Settings for enabling Facebook OAuth login and optional user registration. |
| `microsoft` | [`MicrosoftLoginSetting`](./MicrosoftLoginSetting.brief.md) | no |  |  | Settings for enabling Microsoft Azure AD / Microsoft Entra ID login and optional user registration. |
| `linkedin` | [`LinkedinLoginSetting`](./LinkedinLoginSetting.brief.md) | no |  |  | Settings for enabling LinkedIn OAuth login and optional user registration. |
| `gitlab` | [`GitlabLoginSetting`](./GitlabLoginSetting.brief.md) | no |  |  | Settings for enabling GitLab OAuth login and optional user registration. |
| `github` | [`GithubLoginSetting`](./GithubLoginSetting.brief.md) | no |  |  | Settings for enabling GitHub OAuth login and optional user registration. |

## Constraints

`SOCIAL_LOGIN_CONFIG_MISSING`, `SOCIAL_LOGIN_LEGACY_LOCATION`

Messages and fixes: the full page.
