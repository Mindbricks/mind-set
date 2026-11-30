# AmqpProviderConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AmqpProviderConfig.md](./AmqpProviderConfig.md) · Ontology: [AmqpProviderConfig in Part 1](../ontology/AmqpProviderConfig.md)

External AMQP broker connection credentials and the mirrored-topics mapping.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `host` | `String` | no |  |  | [rabbitmq\|cloudamqp\|artemis] The broker host, e.g. `rabbit.example.com`. |
| `port` | `Integer` | no |  |  | [rabbitmq\|cloudamqp\|artemis] The broker port. |
| `vhost` | `String` | no |  |  | [rabbitmq\|cloudamqp] The AMQP 0-9-1 virtual host, e.g. `/`. |
| `username` | `String` | no |  |  | [rabbitmq\|cloudamqp\|artemis] The broker username. |
| `password` | `String` | no |  |  | [rabbitmq\|cloudamqp\|artemis] The broker password. |
| `connectionString` | `Text` | no |  |  | [azureServiceBus] The full Service Bus connection string (Endpoint=sb://…;SharedAccessKeyName=…;SharedAccessKey=…). |
| `useTls` | `Boolean` | no | `false` |  | [rabbitmq\|cloudamqp\|artemis] Set true to connect over TLS (amqps). azureServiceBus is always TLS via its connection string. |
| `mirroredTopics` | [`AmqpMirroredTopic`](./AmqpMirroredTopic.brief.md)[] | no |  |  | EXPLICIT list of mirrored address/topic mappings the mcpbff KafkaAMQPMirror bridges for this broker. |

## Constraints

`DUPLICATE_MIRRORED_TOPIC`

Messages and fixes: the full page.
