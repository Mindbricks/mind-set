# EnterpriseEvent (brief)

**Level:** `section` · **Family:** [EnterpriseModel](../ontology/families.md#enterprisemodel) (domain `EnterpriseHubConfig`)

Full page: [EnterpriseEvent.md](./EnterpriseEvent.md) · Ontology: [EnterpriseEvent in Part 1](../ontology/EnterpriseEvent.md)

A business event the model subscribes to (section), mapped to a Kafka topic so the rest of the OpenAPPL application can consume it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique event identifier within this model. |
| `amqpProviderName` | `String` | no |  |  | For AMQP-native event transports (SAP Event Mesh = AMQP 1.0; Microsoft Dynamics via Azure Service Bus = AMQP 1.0), the broker this event streams from — must |
| `platformEventSource` | `String` | yes |  |  | The platform-side event source address. |
| `kafkaTopic` | `String` | no |  |  | The Kafka topic the platform event is mirrored onto — the uniform output contract regardless of source transport. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `UNKNOWN_AMQP_PROVIDER`

Messages and fixes: the full page.
