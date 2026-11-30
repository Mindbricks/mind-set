# RenderDataAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [RenderDataAction.md](./RenderDataAction.md) · Ontology: [RenderDataAction in Part 1](../ontology/RenderDataAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Renders a literal string with flat ${key} substitutions from inputData on nodejs.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `inputData` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression producing the value map used for flat ${key} substitutions in the literal template. |
| `template` | `String` | yes |  |  | Literal text containing ${key} placeholders; keys use word characters and read top-level inputData properties. |

## Constraints

`REQUIRED_FIELD_MISSING`, `RENDER_TEMPLATE_IS_LIBRARY_NAME`, `RENDER_TEMPLATE_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
