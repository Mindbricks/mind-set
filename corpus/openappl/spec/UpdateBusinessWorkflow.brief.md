# UpdateBusinessWorkflow (brief)

**Level:** `section` · **Family:** [BusinessWorkflow](../ontology/families.md#businessworkflow) (domain `BusinessApi`)

Full page: [UpdateBusinessWorkflow.md](./UpdateBusinessWorkflow.md) · Ontology: [UpdateBusinessWorkflow in Part 1](../ontology/UpdateBusinessWorkflow.md)

Defines the execution milestones for an `update`-type Business API, used to modify an existing record.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `afterStartBusinessApi` | `String`[] | no |  |  | Executed first, just after the api is started by the controller and BEFORE the login check (pipeline step 0): the context has the raw request, and a session |
| `afterReadParameters` | `String`[] | no |  |  | Triggered after all parameters are read from the request or Redis. |
| `afterTransposeParameters` | `String`[] | no |  |  | Executed after parameters are normalized or transformed. |
| `afterCheckParameters` | `String`[] | no |  |  | Runs after parameter validations complete. |
| `afterCheckBasicAuth` | `String`[] | no |  |  | Fires after role and permission validations. |
| `afterBuildWhereClause` | `String`[] | no |  |  | Occurs once the main `WHERE` clause is generated for the query. |
| `afterFetchInstance` | `String`[] | no |  |  | Fires after manager fetches the target record before it is updated and written to the context for pre-operation checks. |
| `afterCheckInstance` | `String`[] | no |  |  | Triggered after the instance is dispatched and check for basic requirements like existence or ownership. |
| `afterBuildDataClause` | `String`[] | no |  |  | Executed after the update data clause object is constructed and before the actual update operation. |
| `afterMainUpdateOperation` | `String`[] | no |  |  | Runs immediately after the database update operation completes. |
| `afterMissingInstance` | `String`[] | no |  |  | Alternate branch for basics.apiOptions.onNotFound=`complete`. |
| `afterBuildOutput` | `String`[] | no |  |  | Allows final shaping of the response payload before it is sent. |
| `afterSendResponse` | `String`[] | no |  |  | Triggered after the response is sent to the client. |
| `afterApiEvent` | `String`[] | no |  |  | Triggered after the Business API emits an API-level event (if configured). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
