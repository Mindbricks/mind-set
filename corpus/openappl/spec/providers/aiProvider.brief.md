# Provider catalog: aiProvider (brief)

Full page: [aiProvider.md](./aiProvider.md)

Entries of this family are written with [`AiProvider`](../AiProvider.brief.md); the keys below are what an entry's `configuration` takes, per `provider` brand.

**Behaviour rules:** what every compiler must do for this family beyond the keys (webhook signatures, field rules, documented quirks) is in [aiProvider behaviour](../../guides/providers/ai.md).

## Environment names

| Prefix | Key style |
| --- | --- |
| `AI_PROVIDER` | `upperSnake` |

## Brands

| Brand | Keys | Required | Secret |
| --- | --- | --- | --- |
| [`openai`](#openai) | 3 | 1 | 1 |
| [`anthropic`](#anthropic) | 3 | 1 | 1 |
| [`xai`](#xai) | 2 | 1 | 1 |
| [`deepseek`](#deepseek) | 2 | 1 | 1 |
| [`moonshot`](#moonshot) | 2 | 1 | 1 |
| [`fal`](#fal) | 2 | 1 | 1 |
| [`elevenlabs`](#elevenlabs) | 3 | 1 | 1 |
| [`runway`](#runway) | 2 | 1 | 1 |
| [`google`](#google) | 5 | 2 | 2 |
| [`azure-openai`](#azure-openai) | 4 | 3 | 1 |
| [`bedrock`](#bedrock) | 4 | 3 | 2 |
| [`ollama`](#ollama) | 2 | 1 | 0 |
| [`custom`](#custom) | 4 | 2 | 1 |
| [`mock`](#mock) | 1 | 0 | 0 |

## Credentials

| Entry | Value |
| --- | --- |
| `overlayFamily` | ai |
| `credentialSets` | true |
| `credentialModes` | ["auto","sandbox","live"] |
| `mockCredentialMode` | refused |
| `mockBrand` | mock |
| `liveDetection` | none |
| `credentialScopes` | ["saas","tenant","resource","user"] |
| `scopeField` | credentialScopes |
| `scopedBrands` | ["openai","anthropic","xai","deepseek","moonshot","elevenlabs","runway","fal","custom"] |
| `note` | The sets carry the SECRET keys only: a non-secret AI key is baked into the manifest. |

## Keys of every brand

| Key | Type | Secret | Description |
| --- | --- | --- | --- |
| `maxTokens` | number |  | Default cap on generated tokens per call (number). |
| `maxOutputTokens` | number |  | Output-token cap under the name some provider APIs use (number). |
| `maxCompletionTokens` | number |  | Output-token cap under the OpenAI reasoning-model name (number). |
| `tokenLimit` | number |  | Overall token cap (number). |
| `contextWindowTokens` | number |  | Override of the model's context window in tokens, used for compaction (number). |
| `temperature` | number |  | Default sampling temperature (number). |
| `topP` | number |  | Nucleus-sampling probability mass (number). |
| `serviceAccountJson` | text | yes | Service-account JSON (credential material) under any brand and any casing: always a deploy secret, never compiled into the service. |
| `topK` | number |  | Top-k sampling cutoff (number). |

## openai

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | OpenAI API key (sk-...). |
| `organization` | string |  |  |  | OpenAI organization id. |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. gpt-4o-mini. |

## anthropic

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | Anthropic API key. |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. claude-sonnet-4-5. |
| `baseUrl` | string |  |  |  | API root of a proxy or gateway that serves the Anthropic Messages API, e.g. https://gateway.example.com. |

## xai

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | xAI API key. |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. grok-4. |

## deepseek

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | DeepSeek API key. |
| `defaultModel` | string |  |  | read as `model` | Default model. |

## moonshot

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes | Moonshot API key. |

Same rows as under [deepseek](#deepseek): `defaultModel`.

## fal

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | fal.ai API key. |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. fal-ai/flux/dev. |

## elevenlabs

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | ElevenLabs API key. |
| `voice` | string |  |  |  | Default voice id. |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. eleven_multilingual_v2. |

## runway

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes | Runway API key. |

Same rows as under [deepseek](#deepseek): `defaultModel`.

## google

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  | group `auth` (one full group is required) | NOT SUPPORTED - the Vertex adapter never reads an apiKey, and validation refuses it with AI_PROVIDER_UNSUPPORTED_CONFIG. |
| `projectId` | string |  | yes | group `auth` (one full group is required) | Vertex project id. |
| `location` | string |  | yes | group `auth` (one full group is required) | Vertex location, e.g. us-central1. |
| `serviceAccountJson` | text | yes |  | group `auth` (one full group is required) | Vertex service-account JSON (inline). |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. gemini-2.0-flash. |

## azure-openai

| Key | Type | Secret | Required | Default | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  | Azure OpenAI key. |
| `baseUrl` | string |  | yes |  | Azure OpenAI endpoint URL. |
| `deployment` | string |  | yes |  | Deployment name. |
| `apiVersion` | string |  |  | `2024-10-21` | API version. |

## bedrock

| Key | Type | Secret | Required | Notes | Description |
| --- | --- | --- | --- | --- | --- |
| `awsAccessKeyId` | string | yes | yes |  | AWS access key id. |
| `awsSecretAccessKey` | string | yes | yes |  | AWS secret access key. |
| `awsRegion` | string |  | yes |  | AWS region, e.g. us-east-1. |
| `defaultModel` | string |  |  | read as `model` | Default model, e.g. anthropic.claude-3-5-sonnet-20241022-v2:0. |

## ollama

| Key | Type | Required | Description |
| --- | --- | --- | --- |
| `baseUrl` | string | yes | Ollama server URL, e.g. http://localhost:11434. |

Same rows as under [deepseek](#deepseek): `defaultModel`.

## custom

| Key | Type | Secret | Required | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes |  |  | Optional API key. |
| `baseUrl` | string |  | yes |  | Target base URL. |
| `apiFormat` | enum |  | yes | `openai`, `anthropic`, `raw` | Wire format the endpoint speaks. |
| `extraHeaders` | json |  |  |  | Extra request headers as a JSON string. |

## mock

| Key | Type | Description |
| --- | --- | --- |
| `seed` | string | Optional deterministic mock AI seed, defaults to `mindbricks`. |
