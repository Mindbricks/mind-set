# APIKeyAuthConfig (brief)

**Level:** `subsection` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [APIKeyAuthConfig.md](./APIKeyAuthConfig.md) · Ontology: [APIKeyAuthConfig in Part 1](../ontology/APIKeyAuthConfig.md)

Fine-tune API key authentication behavior.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKeyType` | `APIKeyType` | no | `"secret"` | `secret`, `public`, `both` | Declared API-key mode, default secret. |
| `secretApiKeyLocation` | `RequestLocations` | no | `"bearer"` | `bearer`, `cookie`, `header`, `query`, `body`, `urlpath`, `session`, `request` | Where secret API keys are read from in HTTP requests. |
| `publicApiKeyLocation` | `RequestLocations` | no | `"query"` | `bearer`, `cookie`, `header`, `query`, `body`, `urlpath`, `session`, `request` | Declared request location for public API keys, schema default query. |
| `secretApiKeyName` | `String` | no |  |  | Custom header, query parameter, cookie or request-body field name for secret API keys. |
| `publicApiKeyName` | `String` | no |  |  | Declared request name for a public API key. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_NO_SPACE`

Messages and fixes: the full page.
