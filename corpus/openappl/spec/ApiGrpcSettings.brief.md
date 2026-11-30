# ApiGrpcSettings (brief)

**Level:** `section` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [ApiGrpcSettings.md](./ApiGrpcSettings.md) · Ontology: [ApiGrpcSettings in Part 1](../ontology/ApiGrpcSettings.md)

Enables gRPC interface for the Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasGrpcController` | `Boolean` | yes |  |  | Controls whether this API exposes a gRPC method. |
| `responseType` | `GrpcApiResponseType` | no | `"single"` | `single`, `stream` | Specifies whether the gRPC method returns a single result or a stream of results. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `GRPC_RESPONSE_TYPE_REQUIRED`

Messages and fixes: the full page.
