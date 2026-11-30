# AppleLoginConfig (brief)

**Level:** `subsection` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [AppleLoginConfig.md](./AppleLoginConfig.md) · Ontology: [AppleLoginConfig in Part 1](../ontology/AppleLoginConfig.md)

Configuration details for Apple Sign In.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `clientId` | `String` | yes |  |  | The Apple Service ID (not the App ID). |
| `teamId` | `String` | yes |  |  | Your Apple Developer Team ID. |
| `keyId` | `String` | yes |  |  | The Key ID of the Sign In with Apple private key. |
| `privateKey` | `String` | yes |  |  | The contents of the .p8 private key file downloaded from Apple. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
