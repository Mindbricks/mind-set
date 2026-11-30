# FiscalLifecycleHook (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [FiscalLifecycleHook.md](./FiscalLifecycleHook.md) · Ontology: [FiscalLifecycleHook in Part 1](../ontology/FiscalLifecycleHook.md)

A designer-authored MScript handler fired by the fiscal dispatcher when the fiscal document state machine advances.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique name of this hook within its parent FiscalizationConfig. |
| `trigger` | `FiscalLifecycleTrigger` | yes |  | `afterFiscalSubmitted`, `afterFiscalAccepted`, `afterFiscalRejected`, `afterFiscalCanceled`, `afterFiscalFailed` | Which fiscal document lifecycle event fires this hook. |
| `description` | `Text` | no |  |  | Human-readable explanation of what this hook does. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript boolean — when present and falsy, the hook is skipped for this event. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript body executed when the trigger fires. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
