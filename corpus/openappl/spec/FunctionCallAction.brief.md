# FunctionCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FunctionCallAction.md](./FunctionCallAction.md) · Ontology: [FunctionCallAction in Part 1](../ontology/FunctionCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a reusable logic step that calls a library-defined function using MScript syntax.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `callScript` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that defines the function call. |

## Constraints

`REQUIRED_FIELD_MISSING`, `ACTION_PERFORMS_NO_OPERATION`, `CALL_SCRIPT_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
