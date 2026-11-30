# SocialLoginProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [SocialLoginProvidersSettings.md](./SocialLoginProvidersSettings.md) · Ontology: [SocialLoginProvidersSettings in Part 1](../ontology/SocialLoginProvidersSettings.md)

Container for social login provider entries, one per brand (google, apple, facebook, microsoft, linkedin, github, gitlab).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `socialLoginProviders` | [`SocialLoginProvider`](./SocialLoginProvider.brief.md)[] | no |  |  | List of social login providers, one entry per brand. |

## Constraints

`DUPLICATE_ASSET_NAME`, `SOCIAL_LOGIN_PROVIDER_DUPLICATE_BRAND`, `SOCIAL_LOGIN_PROVIDER_SHADOWS_LEGACY`, `UNIQUE_SOCIAL_LOGIN_PROVIDER_NAME`

Messages and fixes: the full page.
