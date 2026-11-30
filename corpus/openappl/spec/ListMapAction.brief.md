# ListMapAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ListMapAction.md](./ListMapAction.md) · Ontology: [ListMapAction in Part 1](../ontology/ListMapAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

This action creates a new list out of a current list by mapping its items with MScript.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sourceList` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression to reference the source array to map from. |
| `itemName` | `String` | yes |  |  | A codesafe string which will be used in code to reference the item of the source array. eg. user |
| `mapScript` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript to return the new item based on the source item. |
| `replacesResult` | `Boolean` | no | `false` |  | List apis only. |

## Constraints

`REQUIRED_FIELD_MISSING`, `LISTMAP_MISSING_SOURCE`

Messages and fixes: the full page.

Example, migration and notes: the full page.
