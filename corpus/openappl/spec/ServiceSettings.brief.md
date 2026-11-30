# ServiceSettings (brief)

**Level:** `chapter` · **Family:** [ServiceSettings](../ontology/families.md#servicesettings) (domain `Service`)

Full page: [ServiceSettings.md](./ServiceSettings.md) · Ontology: [ServiceSettings in Part 1](../ontology/ServiceSettings.md)

Defines the foundational settings of the service module, including basic metadata and authentication configurations.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceBasics` | [`ServiceBasics`](./ServiceBasics.brief.md) | yes |  |  | Defines the basic metadata of the service, including its unique name, description, and optional custom configuration variables. |
| `serviceOptions` | [`ServiceOptions`](./ServiceOptions.brief.md) | no |  |  | Defines basic options of the service for authentication, http and data model |
| `realtimeConfig` | [`RealtimeConfig`](./RealtimeConfig.brief.md) | no |  |  | Configures the Socket.IO server for realtime hubs and WebSocket event subscriptions. |
| `grpcClients` | [`GrpcClientConfig`](./GrpcClientConfig.brief.md)[] | no |  |  | A list of FOREIGN (non-OpenAPPL) gRPC servers this service can call from a `GrpcCallAction` (docs/ADR-grpc-interservice-and-grpccall.md, Part B). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
