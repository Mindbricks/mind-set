# BusinessApi (brief)

**Level:** `namespace` · **Family:** [BusinessApi](../ontology/families.md#businessapi)

Full page: [BusinessApi.md](./BusinessApi.md) · Ontology: [BusinessApi in Part 1](../ontology/BusinessApi.md)

Defines a Business API, a high-level abstraction representing a specific business operation on a primary data object.

## Field applicability by `apiOptions.crudType`

| Block | create | get | list | update | delete |
| --------------------- | :------: | :---: | :----: | :------: | :------: |
| `apiOptions` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `authOptions` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `requestParameters` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `dataClauseItems` | ✓ | — | — | ✓ | — |
| `redisParameters` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `restSettings` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `grpcSettings` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `kafkaSettings` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `sseSettings` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `cronSettings` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `internalCallSettings` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `actions` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `workflow` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `selectClause` | ans. | ✓ | ✓ | ans. | ans. |
| `whereClause` | — | ✓ | ✓ | ✓ | ✓ |
| `getOptions` | — | ✓ | — | — | — |
| `listOptions` | — | — | ✓ | — | — |
| `paginationOptions` | — | — | ✓ | — | — |
| `deleteOptions` | — | — | — | — | ✓ |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basics` | [`BusinessApiBasics`](./BusinessApiBasics.brief.md) | yes |  |  | Core identity and authentication settings for this Business API. |
| `parameters` | [`BusinessApiParameters`](./BusinessApiParameters.brief.md) | no |  |  | Custom and Redis-derived parameters fed into the workflow context. |
| `controllers` | [`BusinessApiControllers`](./BusinessApiControllers.brief.md) | no |  |  | Transport bindings (REST, gRPC, Kafka, SSE, cron, internal call) that expose this Business API. |
| `query` | [`BusinessApiQuery`](./BusinessApiQuery.brief.md) | no |  |  | Data-access shape: select / where / data / list / pagination clauses. |
| `actions` | [`BusinessApiActionStore`](./BusinessApiActionStore.brief.md) | no |  |  | Represents the available logic actions that can be referenced by the Business API's workflow. |
| `workflow` | [`BusinessWorkflow`](./BusinessWorkflow.brief.md) | no |  |  | Defines the logical flow of the Business API, composed of sequenced action names grouped by lifecycle stages. |

## Constraints

`REQUIRED_FIELD_MISSING`, `ABSOLUTE_ROLES_ONLY_ON_PUBLIC_WRITE`, `ABSOLUTE_ROLES_WITHOUT_GATE`, `ADMIN_ROUTE_OPEN`, `ADMIN_ROUTE_OPEN_JOBSTREAM_HIDDEN`, `API_AUTH_GATE_NOT_GENERATED`, `BODY_PARAM_ON_BODYLESS_METHOD`, `BUSINESSAPI_BLOCK_IGNORED`, `CONDITION_LITERAL_FALSE`, `CRON_NO_EFFECT`, `CRON_ON_PARAM_ROUTE`, `CURSOR_MODE_IGNORES_SORT`, `CURSOR_MODE_IGNORES_TOPPICK`, `DATA_CLAUSE_ITEM_NOT_EMITTED`, `DATA_CLAUSE_ITEM_SHADOWED_BY_STATIC_JOIN`, `DATAVIEW_GET_WITHOUT_ID_ADDRESS`, `DATAVIEW_JOIN_NAME_SHADOWED`, `DATAVIEW_MISSING_DATA_OBJECT`, `DATAVIEW_READ_TIME`, `DATAVIEW_READ_TIME_UNBOUNDED`, `DATAVIEW_SELECT_PROPERTIES_INERT`, `DEBRIS_API`, `DELETE_OPTIONS_SOFTDELETE_IGNORED`, `DELETE_OPTIONS_SOFTDELETE_UNAVAILABLE`, `EXPOSE_SECRETS_NOT_IN_VIEW`, `FILTER_PARAM_ACK_STALE`, `FILTER_PARAM_SHADOWED_BY_ROUTE`, `HOLLOW_EFFECT`, `IDLESS_SELECTBY_UNBINDABLE`, `IDLESS_SELECTBY_VESTIGIAL`, `INCLUDE_SOFT_DELETED_ON_CREATE`, `INCLUDE_SOFT_DELETED_ON_DELETE`, `INCLUDE_SOFT_DELETED_WITHOUT_SOFT_DELETE`, `JOBSTREAM_HIDDEN_TARGET_PARAM_UNBINDABLE`, `LIST_PARAM_NOT_A_FILTER`, `LIST_SELECTBY_UNBINDABLE`, `MACHINE_ROUTE_OPEN_TO_USERS`, `MISSING_DATA_CLAUSE_ITEM`, `OWNER_CLAUSE_SHADOWED_BY_SESSION`, `OWNER_PROVENANCE_PAYLOAD_WITH_REST_CREATE`, `OWNER_PROVENANCE_PAYLOAD_WITH_SESSION_PARAM`, `OWNER_PROVENANCE_SESSION_OR_INTERNAL_LANGUAGE`, `OWNERSHIP_CHECK_NOT_APPLICABLE`, `OWNERSHIP_CHECK_WITHOUT_OWNER_FIELD`, `OWNERSHIP_WRITE_RESPONSE_UNBOUNDED`, `PARAM_NOT_STORED`, `PARAM_UNUSED`, `PARENT_OWNERSHIP_CHECK_INCOMPLETE`, `PARENT_OWNERSHIP_OBJECT_NOT_FOUND`, `PARENT_OWNERSHIP_OWNER_FIELD_NOT_FOUND`, `PARENT_OWNERSHIP_UNSUPPORTED_LANGUAGE`, `PAYMENT_START_NO_CALLER_PARAMS`, `PUBLIC_API_WITH_M2M_ONLY_INTENT`, `PUBLIC_API_WITH_ROLE_GATE`, `REQUEST_PARAM_URLPATH_NOT_IN_ROUTE`, `REQUIRED_PARAM_NOT_STORED`, `ROUTE_PARAM_FIELD_UNBOUND`, `SELECT_JOIN_NAME_SHADOWS_COLUMN`, `SERVICE_MANAGER_NAME_COLLISION`, `SINGLE_ACCESS_ROUTE_MISSING_ID`, `UPDATE_ACTION_WITHOUT_WRITE`, `UPDATE_DELETE_WITHOUT_ROW_SELECTOR`, `UPDATE_WRITES_NOTHING`

Messages and fixes: the full page.

Example, migration and notes: the full page.
