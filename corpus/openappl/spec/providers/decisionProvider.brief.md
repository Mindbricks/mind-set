# Provider catalog: decisionProvider (brief)

Full page: [decisionProvider.md](./decisionProvider.md)

Entries of this family are written with [`DecisionProvider`](../DecisionProvider.brief.md); the keys below are what an entry's `configuration` takes, per `provider` brand.

## Environment names

| Prefix | Key style |
| --- | --- |
| `DECISION_PROVIDER` | `upperSnake` |

## Brands

| Brand | Keys | Required | Secret |
| --- | --- | --- | --- |
| [`typesafe`](#typesafe) | 3 | 2 | 1 |
| [`custom`](#custom) | 5 | 1 | 1 |
| [`mock`](#mock) | 1 | 0 | 0 |

## Credentials

| Entry | Value |
| --- | --- |
| `overlayFamily` | decision |
| `credentialSets` | true |
| `credentialModes` | ["auto","sandbox","live","mock"] |
| `mockCredentialMode` | allowed |
| `mockBrand` | mock |
| `liveDetection` | none |
| `credentialScopes` | ["saas"] |
| `scopeField` |  |

## typesafe

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes | TypeSafe AI API key (Bearer). |
| `model` | string |  | yes | PINNED Jev model version sent on every request, e.g. 'jev-1.13.0'. |
| `baseUrl` | string |  |  | Override for the default https://api.typesafe.ai base URL — test harnesses, mock integrator servers and proxies. |

## custom

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `baseUrl` | string |  | yes |  |  | Custom decision endpoint base URL — either a TypeSafe-wire-compatible endpoint or the vendor endpoint an emulation apiFormat is spoken against. |
| `apiKey` | string | yes |  |  |  | Optional API key for the custom endpoint (a private emulation endpoint may be keyless). |
| `apiFormat` | enum |  |  | `systemone` | `systemone`, `openai`, `anthropic` | Wire protocol spoken against baseUrl: 'systemone' = the TypeSafe /v1/systemone contract verbatim; 'openai' / 'anthropic' = the decision interface emulated over |
| `model` | string |  |  |  |  | Pinned model version forwarded to the endpoint (systemone) or the underlying LLM model id (openai/anthropic emulation). |
| `extraHeaders` | json |  |  |  |  | Additional HTTP headers sent on every request, as a JSON object (e.g. an internal gateway routing header). |

## mock

| Key | Type | Description |
| --- | --- | --- |
| `seed` | string | Deterministic seed mixed into the mock's answer derivation — the mock answers all three question types (noul/choice/score) deterministically from (seed, state |
