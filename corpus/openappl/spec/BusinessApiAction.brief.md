# BusinessApiAction (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [BusinessApiAction.md](./BusinessApiAction.md) · Ontology: [BusinessApiAction in Part 1](../ontology/BusinessApiAction.md)

Abstract base class for all Business API actions.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `id` | `String` | no |  |  | The unique identifier of the action, used to reference this action from within a Business API workflow step. |
| `name` | `String` | yes |  |  | A unique human readable camle case name for the action , will also be used as the method name of the api context class. |
| `description` | `Text` | no |  |  | An optional text to describe the purpose and logic of the action, what it does and why it does. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript boolean expression. |
| `contextPropertyName` | `String` | no |  |  | The name of the property under which the result of the action will be written to the context. |
| `writeToResponse` | `Boolean` | no | `false` |  | If true, the result of the action will be written to the API response directly, typically under the property matching the contextPropertyName. |
| `onActionError` | `BusinessApiActionErrorOption` | no | `"throwError"` | `throwError`, `completeApi` | Defines what happens when the action throws an error. `throwError` (default) re-throws, aborts the remaining pipeline and answers the caller with the error |
| `emitProgressInSSEContext` | `Boolean` | no | `false` |  | When true and the API is running in SSE context, this action automatically emits a progress event before and after execution. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `ACTION_ID_CONFLICT`

Messages and fixes: the full page.
