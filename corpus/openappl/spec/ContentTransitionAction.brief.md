# ContentTransitionAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ContentTransitionAction.md](./ContentTransitionAction.md) · Ontology: [ContentTransitionAction in Part 1](../ontology/ContentTransitionAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

BusinessApiAction that drives the publishing lifecycle of a declared ContentModel record from inside a composed workflow — publish, unpublish, schedule, unschedule, archive, restore.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `contentModel` | `String` | yes |  |  | Name of the target content model (must match a service contentModels[].contentBasics.name). |
| `contentId` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression evaluating to the id of the content record the transition targets. |
| `transition` | `ContentTransition` | yes |  | 9 values, see [ContentTransition](./ContentTransitionAction.md#contenttransition) | The publishing transition to run. |
| `publishAt` | [`MScript`](./MScript.brief.md) | no |  |  | For the 'schedule' transition: MScript expression evaluating to the ISO timestamp the record goes live at. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
