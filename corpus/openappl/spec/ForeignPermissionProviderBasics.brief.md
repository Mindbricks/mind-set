# ForeignPermissionProviderBasics (brief)

**Level:** `section` · **Family:** [ForeignPermissionProvider](../ontology/families.md#foreignpermissionprovider) (domain `ProjectAuthentication`)

Full page: [ForeignPermissionProviderBasics.md](./ForeignPermissionProviderBasics.md) · Ontology: [ForeignPermissionProviderBasics in Part 1](../ontology/ForeignPermissionProviderBasics.md)

Transport and decision policy of the foreign permission server (one server, one transport).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `type` | `ForeignPermissionProviderType` | yes |  | `grpc`, `rest` | Transport for the permission server: `grpc` (call a foreign gRPC `service.method` via the shipped grpcUnaryCall machinery, proto emitted from `protoSource`) |
| `endpoint` | `String` | yes |  |  | The permission server address. |
| `protoSource` | `Text` | no |  |  | [grpc only] The FOREIGN permission server's `.proto` contract, supplied INLINE as proto text. |
| `package` | `String` | no |  |  | [grpc only] The proto `package` name to load from `protoSource` (e.g. `permission`). |
| `service` | `String` | no |  |  | [grpc only] The proto `service` name to load from `protoSource` (e.g. `Permission`). |
| `method` | `String` | no |  |  | [grpc only] The rpc method name to invoke on `service` (e.g. `Check`). |
| `restMethod` | `ForeignPermissionRestMethod` | no | `"POST"` | `POST`, `GET` | [rest only] HTTP method used to call the permission server (`POST` default or `GET`). |
| `restPath` | `String` | no |  |  | [rest only] The path appended to `endpoint` for the permission check (e.g. `/check`). |
| `requestIn` | `ForeignPermissionRequestIn` | no | `"body"` | `body`, `query` | [rest only] Where the merged request (params + sessionBindings) is placed on the HTTP call: `body` (JSON body, default — for POST) or `query` (query string |
| `denyWhen` | `String` | no |  |  | MScript RULE evaluated with `result` bound to the RAW server response (any shape — boolean / int / string / complex object); TRUE ⇒ DENY. |
| `messageFrom` | `String` | no |  |  | Optional MScript over `result` → the user-facing deny message (e.g. `result.message \|\| result.errorCode`). |
| `statusFrom` | `String` | no |  |  | Optional MScript over `result` → the HTTP status to raise on deny (e.g. `result.status` to honor 401 invalid-token / 403 denied / 400 / 500). |
| `failOpen` | `Boolean` | no | `false` |  | Transport error / server down policy: `false` (default, fail-CLOSED → deny/403) vs `true` (fail-OPEN → allow). |
| `cacheTtlSeconds` | `Integer` | no | `0` |  | Optional Redis result cache for the permission DECISION (the latency follow-on the ADR flags). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
