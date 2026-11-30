# AiProviderCredentialScopes (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AiProviderCredentialScopes.md](./AiProviderCredentialScopes.md) · Ontology: [AiProviderCredentialScopes in Part 1](../ontology/AiProviderCredentialScopes.md)

Which credential levels below the application owner (saas) may supply the key for one AI provider entry, and who pays for calls made with those keys.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `tenant` | `ProviderCredentialScopeMode` | no | `"off"` | `off`, `optional`, `required` | Tenant level: `off` (default), `optional` or `required`. |
| `user` | `ProviderCredentialScopeMode` | no | `"off"` | `off`, `optional`, `required` | User level: `off` (default), `optional` or `required`. |
| `costPolicy` | `ProviderCredentialCostPolicy` | no | `"ownerPays"` | `ownerPays`, `saasPays` | Who pays for calls made on a tenant, resource or user key. `ownerPays` (default): usage on a user key is charged to that user's own budget only; usage |
| `resource` | [`AiProviderResourceCredentialScope`](./AiProviderResourceCredentialScope.brief.md) | no |  |  | Optional. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
