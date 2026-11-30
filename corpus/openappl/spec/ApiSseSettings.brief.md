# ApiSseSettings (brief)

**Level:** `section` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [ApiSseSettings.md](./ApiSseSettings.md) · Ontology: [ApiSseSettings in Part 1](../ontology/ApiSseSettings.md)

Enables Server-Sent Events (SSE) streaming for a Business API, allowing the API to stream its response as chunks or emit progress events over an SSE connection.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasSseController` | `Boolean` | no | `false` |  | Enables the SSE controller for this API. |
| `responseMode` | `SseResponseMode` | no | `"stream"` | `stream`, `events` | Defines how the SSE endpoint delivers data. 'stream' sends data in chunks (for large datasets, file exports, LLM token streaming). 'events' sends progress |
| `timeout` | `Integer` | no | `300000` |  | Maximum duration in milliseconds for an SSE connection before the server closes it. |
| `chunkSize` | `Integer` | no | `100` |  | Number of rows per chunk when streaming list results. |
| `streamSource` | [`StreamSourceConfig`](./StreamSourceConfig.brief.md) | no |  |  | Reserved source-selection block. |
| `kafkaProgressListeners` | [`KafkaProgressListener`](./KafkaProgressListener.brief.md)[] | no |  |  | Optional array of Kafka topic listeners for receiving progress updates from remote processes. |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`, `SSE_CHUNK_SIZE_OUT_OF_RANGE`, `SSE_TIMEOUT_OUT_OF_RANGE`

Messages and fixes: the full page.
