# EdgeController (brief)

**Level:** `chapter` · **Family:** [EdgeController](../ontology/families.md#edgecontroller) (domain `Service`)

Full page: [EdgeController.md](./EdgeController.md) · Ontology: [EdgeController in Part 1](../ontology/EdgeController.md)

An edge controller defines a fully customized route handled by a developer-defined function.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `edgeControllerOptions` | [`EdgeControllerOptions`](./EdgeControllerOptions.brief.md) | yes |  |  | Configuration object for the edge controller. |
| `edgeRestSettings` | [`EdgeRestSettings`](./EdgeRestSettings.brief.md) | yes |  |  | HTTP settings for exposing the edge controller as a REST API. |
| `edgeKafkaSettings` | [`EdgeKafkaSettings`](./EdgeKafkaSettings.brief.md) | no |  |  | Kafka settings for exposing the edge controller as a Kafka consumer/producer. |
| `edgeCronSettings` | [`EdgeCronSettings`](./EdgeCronSettings.brief.md) | no |  |  | Reserved edge scheduling block retained for blueprint compatibility. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
