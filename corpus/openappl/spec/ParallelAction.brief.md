# ParallelAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ParallelAction.md](./ParallelAction.md) · Ontology: [ParallelAction in Part 1](../ontology/ParallelAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a non-blocking execution group in which multiple actions are executed in parallel.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `actions` | `String`[] | no |  |  | An array of action names (as strings) to be executed concurrently. |

## Constraints

`INVALID_CODE_NAME_FORMAT`, `ACTION_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
