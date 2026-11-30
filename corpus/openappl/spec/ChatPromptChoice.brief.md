# ChatPromptChoice (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatPromptChoice.md](./ChatPromptChoice.md) · Ontology: [ChatPromptChoice in Part 1](../ontology/ChatPromptChoice.md)

One choice of a push prompt: the id a `promptReply` handler matches and the title shown on the button or list row.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `id` | `String` | yes |  |  | The choice id, 1-24 characters of `a-z`, `0-9` and `_`, unique within the prompt; it rides the button payload. |
| `title` | `String` | yes |  |  | The button or list row title, 1 to 20 characters. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
