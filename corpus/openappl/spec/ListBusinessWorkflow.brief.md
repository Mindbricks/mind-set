# ListBusinessWorkflow (brief)

**Level:** `section` · **Family:** [BusinessWorkflow](../ontology/families.md#businessworkflow) (domain `BusinessApi`)

Full page: [ListBusinessWorkflow.md](./ListBusinessWorkflow.md) · Ontology: [ListBusinessWorkflow in Part 1](../ontology/ListBusinessWorkflow.md)

Defines the execution milestones for a `list`-type Business API, which returns a paginated set of records.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `afterStartBusinessApi` | `String`[] | no |  |  | Executed first, just after the api is started by the controller and BEFORE the login check (pipeline step 0): the context has the raw request, and a session |
| `afterReadParameters` | `String`[] | no |  |  | Executed immediately after request and Redis parameters are read into context. |
| `afterTransposeParameters` | `String`[] | no |  |  | Runs after parameter reshaping or normalization logic. |
| `afterCheckParameters` | `String`[] | no |  |  | Executed after required and custom parameters have been validated. |
| `afterCheckBasicAuth` | `String`[] | no |  |  | Runs after role-based access checks. |
| `afterBuildWhereClause` | `String`[] | no |  |  | Triggered after the main query’s `WHERE` clause has been finalized. |
| `afterMainListOperation` | `String`[] | no |  |  | Runs after the paginated list has been retrieved from the database. |
| `afterBuildOutput` | `String`[] | no |  |  | Executed after the response payload has been shaped. |
| `afterSendResponse` | `String`[] | no |  |  | Runs after the list result has been sent to the client. |
| `afterApiEvent` | `String`[] | no |  |  | Executed after the optional API-level event is published (if configured). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
