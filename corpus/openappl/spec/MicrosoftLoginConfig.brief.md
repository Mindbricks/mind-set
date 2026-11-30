# MicrosoftLoginConfig (brief)

**Level:** `subsection` · **Family:** [SocialLoginSettings](../ontology/families.md#socialloginsettings) (domain `ProjectAuthentication`)

Full page: [MicrosoftLoginConfig.md](./MicrosoftLoginConfig.md) · Ontology: [MicrosoftLoginConfig in Part 1](../ontology/MicrosoftLoginConfig.md)

Configuration details for Microsoft OAuth login.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `clientId` | `String` | yes |  |  | The Microsoft Application (client) ID. |
| `clientSecret` | `String` | yes |  |  | The Microsoft client secret (value, not the secret ID). |
| `tenant` | `String` | no | `"common"` |  | Controls which Microsoft account types can sign in. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
