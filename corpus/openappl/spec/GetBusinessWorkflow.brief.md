# GetBusinessWorkflow (brief)

**Level:** `section` · **Family:** [BusinessWorkflow](../ontology/families.md#businessworkflow) (domain `BusinessApi`)

Full page: [GetBusinessWorkflow.md](./GetBusinessWorkflow.md) · Ontology: [GetBusinessWorkflow in Part 1](../ontology/GetBusinessWorkflow.md)

Defines the execution milestones for a `get`-type Business API, which retrieves a single record.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `afterStartBusinessApi` | `String`[] | no |  |  | Executed first, just after the api is started by the controller and BEFORE the login check (pipeline step 0): the context has the raw request, and a session |
| `afterReadParameters` | `String`[] | no |  |  | Executed after parameters are extracted from the request. |
| `afterTransposeParameters` | `String`[] | no |  |  | Runs after parameter transformation, such as type coercion or merging Redis parameters. |
| `afterCheckParameters` | `String`[] | no |  |  | Triggered after core validations on required or custom parameters complete. |
| `afterCheckBasicAuth` | `String`[] | no |  |  | Executed after basic role and permission checks are performed. |
| `afterBuildWhereClause` | `String`[] | no |  |  | Occurs once the main `WHERE` clause is generated for the query. |
| `afterMainGetOperation` | `String`[] | no |  |  | Runs immediately after the object is fetched from the database. |
| `afterCheckInstance` | `String`[] | no |  |  | Triggered after the instance is dispatched and check for basic requirements like existence or ownership. |
| `afterMissingInstance` | `String`[] | no |  |  | Alternate branch for basics.apiOptions.onNotFound=`complete`. |
| `afterBuildOutput` | `String`[] | no |  |  | Executes after the response payload is constructed but before it is sent. |
| `afterSendResponse` | `String`[] | no |  |  | Triggered after the response is dispatched. |
| `afterApiEvent` | `String`[] | no |  |  | Runs after the optional API-level event has been emitted. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
