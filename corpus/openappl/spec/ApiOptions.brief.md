# ApiOptions (brief)

**Level:** `section` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [ApiOptions.md](./ApiOptions.md) · Ontology: [ApiOptions in Part 1](../ontology/ApiOptions.md)

Main configuration section for a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataObjectName` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | yes |  |  | Specifies the primary data object that this Business API interacts with. |
| `dataViewName` | `String` | no |  |  | Optional. |
| `crudType` | `CrudTypes` | yes |  | `create`, `update`, `get`, `list`, `delete` | Defines the primary operation type for this API. |
| `name` | `String` | yes |  |  | A unique, human-readable name for the API, used for referencing in documentation and the UI. |
| `apiDescription` | `Text` | no |  |  | A brief explanation of the API's business purpose or logic. |
| `frontendDocument` | `Text` | no |  |  | A text based information to inform the frontend developer or frontend AI agent about the api specific UX behaviour of the api logic based on user stories |
| `testingNotes` | `Text` | no |  |  | Free-text markdown block written by the designer at apply time, describing how this API's happy path should be tested. |
| `raiseApiEvent` | `Boolean` | no | `false` |  | Indicates whether the Business API should emit an API-level event after successful execution. |
| `raisedEventTopic` | `String` | no |  |  | Optional. |
| `blockMcp` | `Boolean` | no | `false` |  | When true, this Business API is left out of its service's public `GET /tools` registry, so mcpbff does not publish it as an MCP tool and the agent hub's |
| `mcpExposed` | `Boolean` | no | `false` |  | RETIRED: no generator reads this flag to decide MCP exposure, so setting it neither adds nor removes a tool. |
| `isDefaultApi` | `Boolean` | no | `false` |  | Marks this API as the canonical API for its crudType on the associated data object. |
| `useIdempotencyKey` | `Boolean` | no | `false` |  | When true, this API supports idempotent replay. |
| `includeSoftDeleted` | `Boolean` | no | `false` |  | Opt this API OUT of the soft-delete row filter. |
| `loadShedTier` | `Integer` | no |  |  | Optional shed-priority tier (integer 0-5) this API declares for itself when the owning service runs a `loadShield` (0 = never shed — bypasses the shield queue |
| `onNotFound` | `ApiOnNotFoundPolicy` | no | `"throw404"` | `throw404`, `complete` | Policy for a missing target row on get/update/delete APIs. `throw404` keeps the ordinary not-found response. `complete` routes a get/prefetch miss |
| `exposeSecrets` | `String`[] | no |  |  | The `isSecret` columns THIS api is allowed to carry in its own response, named one by one. |
| `visitSettings` | [`VisitSettings`](./VisitSettings.brief.md) | no |  |  | Makes this BusinessApi a VISIT source (docs/ADR-object-visits-pattern.md): WHICH call counts as a visit of its data object, with which signal, and how it |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `API_ONNOTFOUND_EXECUTION_PATH_UNSUPPORTED`, `API_ONNOTFOUND_TRANSPORT_UNSUPPORTED`, `BUSINESS_API_NOT_FOUND_POLICY_INVALID_CRUD`, `INVALID_CODE_NAME_FORMAT`, `KAFKA_RAISED_EVENT_TOPIC_UNGUESSABLE`, `RAISED_EVENT_TOPIC_INVALID`

Messages and fixes: the full page.

Example, migration and notes: the full page.
