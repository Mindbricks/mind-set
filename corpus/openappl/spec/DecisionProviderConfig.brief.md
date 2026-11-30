# DecisionProviderConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [DecisionProviderConfig.md](./DecisionProviderConfig.md) · Ontology: [DecisionProviderConfig in Part 1](../ontology/DecisionProviderConfig.md)

Provider credentials and settings for a DecisionProvider entry.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | `String` | no |  |  | (typesafe/custom) API key. |
| `model` | `String` | no |  |  | (typesafe/custom) The PINNED model version the adapter sends on every request, e.g. 'jev-1.13.0'. |
| `baseUrl` | `String` | no |  |  | (custom: required; typesafe: optional) Endpoint base URL. |
| `apiFormat` | `DecisionApiFormat` | no | `"systemone"` | `systemone`, `openai`, `anthropic` | (custom) The wire protocol spoken against baseUrl. 'systemone' (default) = the TypeSafe /v1/systemone request/response contract, verbatim; 'openai' / |
| `extraHeaders` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | (custom) Additional HTTP headers sent on every request to baseUrl (e.g. an internal gateway routing header). |
| `seed` | `String` | no |  |  | (mock) Deterministic seed mixed into the mock's answer derivation. |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
