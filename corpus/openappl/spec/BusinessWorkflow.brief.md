# BusinessWorkflow (brief)

**Level:** `chapter` · **Family:** [BusinessWorkflow](../ontology/families.md#businessworkflow) (domain `BusinessApi`)

Full page: [BusinessWorkflow.md](./BusinessWorkflow.md) · Ontology: [BusinessWorkflow in Part 1](../ontology/BusinessWorkflow.md)

Defines the execution flow milestones of a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `create` | [`CreateBusinessWorkflow`](./CreateBusinessWorkflow.brief.md) | no |  |  | The milestone execution flow for a `create`-type API. |
| `update` | [`UpdateBusinessWorkflow`](./UpdateBusinessWorkflow.brief.md) | no |  |  | The milestone execution flow for an `update`-type API. |
| `delete` | [`DeleteBusinessWorkflow`](./DeleteBusinessWorkflow.brief.md) | no |  |  | The milestone execution flow for a `delete`-type API. |
| `get` | [`GetBusinessWorkflow`](./GetBusinessWorkflow.brief.md) | no |  |  | The milestone execution flow for a `get`-type API. |
| `list` | [`ListBusinessWorkflow`](./ListBusinessWorkflow.brief.md) | no |  |  | The milestone execution flow for a `list`-type API. |

## Constraints

`AFTER_MISSING_INSTANCE_REQUIRES_COMPLETE`, `WORKFLOW_ACTION_NOT_FOUND`, `WORKFLOW_ACTION_UNSCHEDULED`, `WORKFLOW_CRUDTYPE_MISMATCH`, `WORKFLOW_DUPLICATE_REF`, `WORKFLOW_LOOP_MEMBER_DOUBLE_LISTED`, `WORKFLOW_MILESTONE_ALIASED`, `WORKFLOW_UNKNOWN_MILESTONE`

Messages and fixes: the full page.
