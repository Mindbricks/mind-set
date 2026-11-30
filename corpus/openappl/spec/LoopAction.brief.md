# LoopAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [LoopAction.md](./LoopAction.md) · Ontology: [LoopAction in Part 1](../ontology/LoopAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a repeated execution block within a Business API workflow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `loopFor` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to an iterable (such as an array). |
| `loopItemName` | `String` | yes |  |  | The name of the variable representing the current item in each loop iteration. |
| `isParallel` | `Boolean` | no | `false` |  | A boolean value to control the non-blocking behaviour of the loop steps. |
| `actions` | `String`[] | no |  |  | An array of action names (as strings) to execute during each loop iteration. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `ACTION_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
