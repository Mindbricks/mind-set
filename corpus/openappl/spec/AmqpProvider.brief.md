# AmqpProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AmqpProvider.md](./AmqpProvider.md) · Ontology: [AmqpProvider in Part 1](../ontology/AmqpProvider.md)

A named external AMQP broker configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `AmqpProviderType` | no | `"rabbitmq"` | `rabbitmq`, `cloudamqp`, `artemis`, `azureServiceBus` | The broker brand. |
| `configuration` | [`AmqpProviderConfig`](./AmqpProviderConfig.brief.md) | no |  |  | Connection details + the mirroredTopics mapping list. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
