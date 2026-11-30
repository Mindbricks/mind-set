# Provider catalog: socialLoginProvider (brief)

Full page: [socialLoginProvider.md](./socialLoginProvider.md)

Entries of this family are written with [`SocialLoginProvider`](../SocialLoginProvider.brief.md); the keys below are what an entry's `configuration` takes, per `provider` brand.

## Environment names

| Prefix | Key style |
| --- | --- |
| `SOCIAL_LOGIN` | `verbatim` |

## Brands

| Brand | Keys | Required | Secret |
| --- | --- | --- | --- |
| [`google`](#google) | 2 | 2 | 1 |
| [`apple`](#apple) | 4 | 4 | 1 |
| [`facebook`](#facebook) | 2 | 2 | 1 |
| [`microsoft`](#microsoft) | 3 | 2 | 1 |
| [`linkedin`](#linkedin) | 2 | 2 | 1 |
| [`gitlab`](#gitlab) | 2 | 2 | 1 |
| [`github`](#github) | 2 | 2 | 1 |

## Credentials

| Entry | Value |
| --- | --- |
| `overlayFamily` | socialLogin |
| `credentialSets` | true |
| `credentialModes` | ["auto","sandbox","live"] |
| `mockCredentialMode` | refused |
| `mockBrand` |  |
| `liveDetection` | none |
| `credentialScopes` | ["saas"] |
| `scopeField` |  |
| `note` | The OAuth routes need a real client, so the credential mode `mock` is refused; the test kit's mock OAuth server is test-only. |

## google

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | Google OAuth client id. |
| `clientSecret` | string | yes | yes | Google OAuth client secret. |

## apple

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | Apple Services ID (not the App ID). |
| `teamId` | string |  | yes | Apple Developer Team ID. |
| `keyId` | string |  | yes | Key ID of the Sign In with Apple key. |
| `privateKey` | text | yes | yes | Contents of the Sign In with Apple .p8 key. |

## facebook

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | Facebook (App ID / App Secret) OAuth client id. |
| `clientSecret` | string | yes | yes | Facebook (App ID / App Secret) OAuth client secret. |

## microsoft

| Key | Type | Secret | Required | Default | Description |
| --- | --- | --- | --- | --- | --- |
| `clientId` | string |  | yes |  | Microsoft OAuth client id. |
| `clientSecret` | string | yes | yes |  | Microsoft OAuth client secret. |
| `tenant` | string |  |  | `common` | Accepted accounts: 'common', 'organizations', 'consumers' or a directory ID. |

## linkedin

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | LinkedIn OAuth client id. |
| `clientSecret` | string | yes | yes | LinkedIn OAuth client secret. |

## gitlab

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | GitLab OAuth client id. |
| `clientSecret` | string | yes | yes | GitLab OAuth client secret. |

## github

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | string |  | yes | GitHub OAuth client id. |
| `clientSecret` | string | yes | yes | GitHub OAuth client secret. |
