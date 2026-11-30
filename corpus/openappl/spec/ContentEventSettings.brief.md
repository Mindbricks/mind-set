# ContentEventSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentEventSettings.md](./ContentEventSettings.md) · Ontology: [ContentEventSettings in Part 1](../ontology/ContentEventSettings.md)

Content lifecycle events are published to the project Kafka bus for transitions and version capture.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `publishLifecycleEvents` | `Boolean` | no | `true` |  | When true (default), the model publishes its editorial lifecycle events to Kafka. |
| `webhooks` | [`ContentWebhook`](./ContentWebhook.brief.md)[] | no |  |  | Outbound publishing webhooks of this content model. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
