# ApiKafkaSettings (brief)

**Level:** `section` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [ApiKafkaSettings.md](./ApiKafkaSettings.md) · Ontology: [ApiKafkaSettings in Part 1](../ontology/ApiKafkaSettings.md)

Configures Kafka as a trigger mechanism for the Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasKafkaController` | `Boolean` | no | `false` |  | Enables the Kafka controller for this API. |
| `requestTopicName` | `String` | yes |  |  | Name of the main Kafka topic this API listens to. |
| `responseTopicName` | `String` | no |  |  | Topic name to which the API response will be published. |
| `deadLetterEnabled` | `Boolean` | no | `false` |  | Opt-in dead-letter publishing for messages the manager pipeline REJECTS. |
| `deadLetterPerTopic` | `Boolean` | no | `false` |  | Opt-in per-incoming-topic default dead-letter names. |
| `deadLetterTopicName` | `String` | no |  |  | Topic the rejected messages are published to when `deadLetterEnabled` is true. |
| `requestTopicNames` | `String`[] | no |  |  | Additional Kafka topics this API listens to, next to `requestTopicName`. |
| `notFoundRedeliverSeconds` | `Integer` | no | `0` |  | Bounded redelivery for an event that arrives BEFORE the row it targets (out-of-order events across services). |

## Constraints

`REQUIRED_FIELD_MISSING`, `VALUE_OUT_OF_RANGE`, `KAFKA_DEAD_LETTER_TOPIC_INERT`, `KAFKA_NOT_FOUND_REDELIVERY_NO_MAIN_TARGET`, `KAFKA_NOT_FOUND_REDELIVERY_WITH_COMPLETE`, `KAFKA_TOPIC_CONTEXT_SHADOWED`, `KAFKA_TOPIC_NAME_INVALID`

Messages and fixes: the full page.
