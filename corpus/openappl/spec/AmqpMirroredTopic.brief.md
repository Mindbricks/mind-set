# AmqpMirroredTopic (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AmqpMirroredTopic.md](./AmqpMirroredTopic.md) · Ontology: [AmqpMirroredTopic in Part 1](../ontology/AmqpMirroredTopic.md)

One explicit mirrored mapping between an AMQP address and a Kafka topic. `direction` decides the flow: `amqpToKafka` consumes the AMQP address and produces to the Kafka topic; `kafkaToAmqp` consumes the Kafka topic and publishes to the AMQP address. `kafkaTopic` defaults to `amqpAddress` when omitted.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `direction` | `AmqpMirrorDirection` | yes |  | `amqpToKafka`, `kafkaToAmqp` | The mirroring direction. 'amqpToKafka' = consume messages from the AMQP address and produce them to the Kafka topic; 'kafkaToAmqp' = consume the Kafka topic |
| `amqpAddress` | `String` | yes |  |  | The address on the AMQP broker — a queue / exchange (0-9-1) or an AMQP 1.0 address (Artemis address, Service Bus queue/topic). |
| `kafkaTopic` | `String` | no |  |  | The Kafka topic on the project bus this mapping mirrors with. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `AMQP_ADDRESS_EMPTY`

Messages and fixes: the full page.
