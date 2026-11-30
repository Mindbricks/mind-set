# InterserviceCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [InterserviceCallAction.md](./InterserviceCallAction.md) · Ontology: [InterserviceCallAction in Part 1](../ontology/InterserviceCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Calls another Business API defined in a different microservice.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetService` | `String` | yes |  |  | The logical name of the microservice where the target Business API is defined. |
| `targetApi` | `String` | yes |  |  | The name of the target Business API to call in the foreign service. |
| `apiParameters` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | A list of key-value MScript expressions passed as input parameters to the target API. |
| `responseProperty` | `String` | no |  |  | If defined, only the specified property will be extracted from the target API response; otherwise the full response body is stored. |
| `isArray` | `Boolean` | yes |  |  | If true, the result is expected to be an array. |
| `forwardCallerToken` | `Boolean` | no | `false` |  | When `true`, forward the inbound caller's session token to the downstream service as `Authorization: Bearer <token>` so the call runs under the user's identity |
| `transport` | `InterserviceTransport` | no | `"auto"` | `auto`, `rest`, `grpc` | Selects the transport for the interservice call. `auto` (default) uses gRPC automatically when the target Business API has a gRPC controller |
| `tenantContext` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression yielding the CODENAME of the tenant this call must run inside, on a multi-tenant project. |
| `timeoutMs` | `Integer` | no |  |  | Optional positive integer timeout in milliseconds, at most 2147483647 (the Node.js timer maximum), for REST and gRPC inter-service calls. |
| `applyField` | [`InterserviceApplyField`](./InterserviceApplyField.brief.md) | no |  |  | Applies ONE data-determined field on one record of the target service through the target's own typed update API (InterserviceApplyField). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`, `API_NOT_FOUND`, `INTERSERVICE_FORWARDED_CALLER_ROLE_GATE`, `INTERSERVICE_GRPC_TRANSPORT_FALLBACK`, `INTERSERVICE_LIST_ENVELOPE_AS_ARRAY`, `INTERSERVICE_PARAM_MISSING`, `INTERSERVICE_PARAM_UNPLACEABLE`, `INTERSERVICE_PATH_PARAM_UNBOUND`, `INTERSERVICE_RESPONSE_PROPERTY_UNKNOWN`, `INTERSERVICE_TARGET_NOT_MOUNTED`, `INTERSERVICE_TARGET_UNREACHABLE`, `INTERSERVICE_TENANT_CONTEXT_INERT`, `INTERSERVICE_TIMEOUT_INVALID`, `M2M_CALLER_BLOCKED`, `M2M_CALLER_NOT_ALLOWED`, `SERVICE_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
