# SocialLoginProviderConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [SocialLoginProviderConfig.md](./SocialLoginProviderConfig.md) · Ontology: [SocialLoginProviderConfig in Part 1](../ontology/SocialLoginProviderConfig.md)

OAuth client credentials of a SocialLoginProvider entry.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `clientId` | `String` | no |  |  | (all brands) OAuth client id: the Google client ID, the Facebook App ID, the Microsoft Application (client) ID, the LinkedIn / GitHub / GitLab client ID |
| `clientSecret` | `String` | no |  |  | (every brand except apple) OAuth client secret. |
| `tenant` | `String` | no | `"common"` |  | (microsoft) Which Microsoft accounts may sign in: 'common' (default, personal and work/school), 'organizations' (work/school only), 'consumers' (personal only) |
| `teamId` | `String` | no |  |  | (apple) Your Apple Developer Team ID, a 10-character string. |
| `keyId` | `String` | no |  |  | (apple) The Key ID of the Sign In with Apple private key. |
| `privateKey` | `String` | no |  |  | (apple) The contents of the Sign In with Apple .p8 key, which signs the short-lived ES256 client secret. |

## Constraints

No rule beyond the property types is attributed to this pattern.
