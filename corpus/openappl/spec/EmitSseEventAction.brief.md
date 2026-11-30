# EmitSseEventAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [EmitSseEventAction.md](./EmitSseEventAction.md) · Ontology: [EmitSseEventAction in Part 1](../ontology/EmitSseEventAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Emits a custom SSE event during the workflow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `eventName` | `String` | yes |  |  | The SSE event name to emit to the client (e.g., 'jobCreated', 'phaseComplete'). |
| `data` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression evaluated against the pipeline context to build the event payload. |

## Constraints

`REQUIRED_FIELD_MISSING`, `EXPLICIT_EVENT_NAME_REQUIRED`, `SSE_EVENT_NAME_WHITESPACE`

Messages and fixes: the full page.

Example, migration and notes: the full page.
