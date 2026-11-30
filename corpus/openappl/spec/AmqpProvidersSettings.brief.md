# AmqpProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AmqpProvidersSettings.md](./AmqpProvidersSettings.md) · Ontology: [AmqpProvidersSettings in Part 1](../ontology/AmqpProvidersSettings.md)

Container for external AMQP broker configurations.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `amqpProviders` | [`AmqpProvider`](./AmqpProvider.brief.md)[] | no |  |  | List of configured external AMQP brokers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
