# ChatHandlerParameter (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatHandlerParameter.md](./ChatHandlerParameter.md) · Ontology: [ChatHandlerParameter in Part 1](../ontology/ChatHandlerParameter.md)

One name and template value pair of a chat handler: an API parameter of `action.parameters`, or a data key a push prompt records (`prompts[].data`).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The API parameter name (action) or the data key (prompt data, read back as `prompt.data.<key>`). |
| `value` | `String` | yes |  |  | A template: literal text with `{{path}}` placeholders over a closed set of roots (`text`, `args`, `match`, `location`, `media`, `contact`, `sender`, `user` |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
