# GrpcClientConfig (brief)

**Level:** `section` · **Family:** [ServiceSettings](../ontology/families.md#servicesettings) (domain `Service`)

Full page: [GrpcClientConfig.md](./GrpcClientConfig.md) · Ontology: [GrpcClientConfig in Part 1](../ontology/GrpcClientConfig.md)

A named, FOREIGN gRPC server this service can call via a `GrpcCallAction` (docs/ADR-grpc-interservice-and-grpccall.md, Part B).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique codeName for this gRPC client within the service. |
| `endpoint` | `String` | yes |  |  | The foreign gRPC server's address. |
| `protoSource` | `Text` | yes |  |  | The FOREIGN server's `.proto` contract, supplied INLINE as proto text (the primary form). |
| `package` | `String` | yes |  |  | The proto `package` name to load from `protoSource` (e.g. `payment`). |
| `service` | `String` | yes |  |  | The proto `service` name to load from `protoSource` (e.g. `PaymentService`). |
| `metadata` | [`GrpcClientMetadataItem`](./GrpcClientMetadataItem.brief.md)[] | no |  |  | Optional STATIC metadata headers sent on every call to this foreign server (e.g. an API key or a Bearer token the server expects). |
| `tls` | [`GrpcClientTls`](./GrpcClientTls.brief.md) | no |  |  | Optional transport security. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `GRPC_PROTO_PACKAGE_MISMATCH`, `GRPC_PROTO_SERVICE_MISMATCH`

Messages and fixes: the full page.
