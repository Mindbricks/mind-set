# CreateBusinessWorkflow (brief)

**Level:** `section` · **Family:** [BusinessWorkflow](../ontology/families.md#businessworkflow) (domain `BusinessApi`)

Full page: [CreateBusinessWorkflow.md](./CreateBusinessWorkflow.md) · Ontology: [CreateBusinessWorkflow in Part 1](../ontology/CreateBusinessWorkflow.md)

Defines the standard execution milestones for a `create`-type Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `afterStartBusinessApi` | `String`[] | no |  |  | Executed first, just after the api is started by the controller and BEFORE the login check (pipeline step 0): the context has the raw request, and a session |
| `afterReadParameters` | `String`[] | no |  |  | Triggered after all parameters are read from the request or Redis. |
| `afterTransposeParameters` | `String`[] | no |  |  | Executed after parameters are normalized or transformed. |
| `afterCheckParameters` | `String`[] | no |  |  | Runs after parameter validations complete. |
| `afterCheckBasicAuth` | `String`[] | no |  |  | Fires after role and permission validations. |
| `afterBuildDataClause` | `String`[] | no |  |  | Executed after the data clause object is constructed and before the actual create operation. |
| `afterMainCreateOperation` | `String`[] | no |  |  | Runs immediately after the database insert operation completes. |
| `afterBuildOutput` | `String`[] | no |  |  | Allows final shaping of the response payload before it is sent. |
| `afterSendResponse` | `String`[] | no |  |  | Triggered after the response is sent to the client. |
| `afterApiEvent` | `String`[] | no |  |  | Triggered after the Business API emits an API-level event (if configured). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
