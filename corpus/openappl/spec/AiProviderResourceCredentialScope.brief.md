# AiProviderResourceCredentialScope (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AiProviderResourceCredentialScope.md](./AiProviderResourceCredentialScope.md) · Ontology: [AiProviderResourceCredentialScope in Part 1](../ontology/AiProviderResourceCredentialScope.md)

The resource level of one AI provider entry's scoped credentials: which data object's rows may own a key, how the row is found from a call, and which member roles manage and use the key.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `ProviderCredentialScopeMode` | no | `"off"` | `off`, `optional`, `required` | `off` (default), `optional` or `required`. `optional`: a member's call uses the row's key when the row has one, and falls through to the tenant and saas levels |
| `dataObject` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | The data object whose rows own the keys, e.g. `workspace`. |
| `idFrom` | [`MScript`](./MScript.brief.md) | no |  |  | A property path of `params` or `session` that yields the row id (a string), e.g. `{ "js": "params.workspaceId" }`, `session.workspaceId` |
| `managers` | `String`[] | no |  |  | Member roles that may set, replace and delete the row's key, e.g. `["admin"]`. |
| `users` | `String`[] | no |  |  | Member roles whose calls may use the row's key, e.g. `["member", "admin"]`. |
| `budget` | [`AiProviderResourceCredentialBudget`](./AiProviderResourceCredentialBudget.brief.md) | no |  |  | Optional spend limit for calls made on a row's key. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
