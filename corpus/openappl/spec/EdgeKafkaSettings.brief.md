# EdgeKafkaSettings (brief)

**Level:** `section` · **Family:** [EdgeController](../ontology/families.md#edgecontroller) (domain `Service`)

Full page: [EdgeKafkaSettings.md](./EdgeKafkaSettings.md) · Ontology: [EdgeKafkaSettings in Part 1](../ontology/EdgeKafkaSettings.md)

Defines Kafka consumer/producer settings for the edge controller.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `kafkaEnabled` | `Boolean` | no | `false` |  | Set to true if you want your edge function to be triggered by Kafka messages from the specified request topic. |
| `requestTopic` | `String` | no |  |  | The Kafka topic name from which messages will be consumed to trigger the edge function. |
| `responseTopic` | `String` | no |  |  | Optional Kafka topic name where the edge function's response will be published. |

## Constraints

No rule beyond the property types is attributed to this pattern.
