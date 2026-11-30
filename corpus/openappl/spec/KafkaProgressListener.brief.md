# KafkaProgressListener (brief)

**Level:** `subsection` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [KafkaProgressListener.md](./KafkaProgressListener.md) · Ontology: [KafkaProgressListener in Part 1](../ontology/KafkaProgressListener.md)

Configures a Kafka topic subscription for receiving progress updates from remote processes during an SSE connection.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `relayKafkaProgress` | `const { relayKafkaProgress } = require("common")` | The SSE relay the progress listener runs on: relays correlated Kafka progress messages to the client | nodejs, java, dotnet |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `topic` | `String` | yes |  |  | The Kafka topic to subscribe to for receiving progress messages. |
| `correlationField` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression evaluated against the pipeline context to extract the correlation ID (e.g., `{ "js": "this.dbResult.jobId" }`). |
| `kafkaFilterField` | `String` | yes |  |  | The field name in the incoming Kafka message payload to match against the correlation ID. |
| `eventName` | `String` | yes |  |  | The SSE event name to emit to the client when a matching Kafka message is received. |
| `payloadMapping` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression to extract or transform data from the Kafka message payload. |
| `completeWhen` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluated against the Kafka message (as msg). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
