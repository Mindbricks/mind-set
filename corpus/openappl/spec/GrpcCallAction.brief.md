# GrpcCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [GrpcCallAction.md](./GrpcCallAction.md) · Ontology: [GrpcCallAction in Part 1](../ontology/GrpcCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Calls a FOREIGN (non-OpenAPPL) gRPC server during Business API execution (docs/ADR-grpc-interservice-and-grpccall.md, Part B).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `grpcClientName` | `String` | yes |  |  | Codename of the foreign gRPC client to call. |
| `grpcMethodName` | `String` | yes |  |  | The rpc method name to invoke on the grpcClient's `service` (must be declared in the grpcClient's proto, e.g. `CreateCharge`). |
| `request` | [`GrpcCallRequest`](./GrpcCallRequest.brief.md) | no |  |  | The request message sent to the gRPC method. |
| `responsePath` | `String` | no |  |  | Optional dotted path into the decoded Response message to extract the value of interest (e.g. `charge.id`, `result.items`). |
| `isArray` | `Boolean` | yes |  |  | If true, the extracted value (`responsePath` result, or the whole Response) is expected to be an array and is treated as such during response and context |
| `streaming` | `Boolean` | yes |  |  | If true, the `grpcMethodName` is a SERVER-streaming rpc (`rpc X(Req) returns (stream Resp)`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `GRPC_CLIENT_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
