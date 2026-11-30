# AiProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AiProvider.md](./AiProvider.md) · Ontology: [AiProvider in Part 1](../ontology/AiProvider.md)

A named AI provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `AiProviderType` | no | `"openai"` | 14 values, see [AiProviderType](./AiProvider.md#aiprovidertype) | The backend provider implementation. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of provider-specific credentials and settings. |
| `credentialScopes` | [`AiProviderCredentialScopes`](./AiProviderCredentialScopes.brief.md) | no |  |  | Optional. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `AI_PROVIDER_MOCK_UNSUPPORTED_LANGUAGE`, `UNIQUE_AI_PROVIDER_NAME`

Messages and fixes: the full page.
