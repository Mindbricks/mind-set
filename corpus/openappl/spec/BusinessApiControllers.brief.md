# BusinessApiControllers (brief)

**Level:** `chapter` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [BusinessApiControllers.md](./BusinessApiControllers.md) · Ontology: [BusinessApiControllers in Part 1](../ontology/BusinessApiControllers.md)

Transport bindings of a `BusinessApi` (section): the optional REST, gRPC, Kafka, SSE, cron and internal-call controller settings that expose the API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `restSettings` | [`ApiRestSettings`](./ApiRestSettings.brief.md) | no |  |  | Defines HTTP REST controller settings such as method and route path. |
| `grpcSettings` | [`ApiGrpcSettings`](./ApiGrpcSettings.brief.md) | no |  |  | Enables gRPC access for this Business API and configures the request and response schemas. gRPC is disabled by default unless explicitly configured. |
| `kafkaSettings` | [`ApiKafkaSettings`](./ApiKafkaSettings.brief.md) | no |  |  | Enables this Business API to be triggered by Kafka events. |
| `sseSettings` | [`ApiSseSettings`](./ApiSseSettings.brief.md) | no |  |  | Enables Server-Sent Events (SSE) streaming for this Business API. |
| `cronSettings` | [`ApiCronSettings`](./ApiCronSettings.brief.md) | no |  |  | Schedules this Business API for automatic execution at specified intervals. |
| `internalCallSettings` | [`ApiInternalCallSettings`](./ApiInternalCallSettings.brief.md) | no |  |  | Enables in-process invocation of this Business API from same-service designer scripts — payment lifecycle hooks call it as `await API.<name>(params)`. |

## Constraints

No rule beyond the property types is attributed to this pattern.
