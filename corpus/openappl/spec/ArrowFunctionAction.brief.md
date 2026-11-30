# ArrowFunctionAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ArrowFunctionAction.md](./ArrowFunctionAction.md) · Ontology: [ArrowFunctionAction in Part 1](../ontology/ArrowFunctionAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

This action defines a reusable function and sets it to the context with the contextPropertyName name.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `parameterNames` | `String`[] | no |  |  | An array of strings to represent the names of the function parameters |
| `functionBody` | `Text` | yes |  |  | The JavaScript function body, enclosed in a block ({}). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
