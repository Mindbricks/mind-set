# CollateListsAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CollateListsAction.md](./CollateListsAction.md) · Ontology: [CollateListsAction in Part 1](../ontology/CollateListsAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Use CollateListsAction to collate a list of objects to another list of objects like aggregating an adress list to a user list.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sourceList` | [`MScript`](./MScript.brief.md) | yes |  |  | An Mscript that will be evaluated to the source object array where the source objects will be collected from. |
| `targetList` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript that will be evealuted to the target object array that the collected objects will be aggregated to. |
| `sourceKey` | `String` | yes |  |  | The name of the property of the source object to match with the target object. |
| `targetKey` | `String` | yes |  |  | The name of the property of the target object to match with the osurce object. |
| `nameInTarget` | `String` | yes |  |  | The name of the property that will be created in the target object to store the copied source object or objects. |
| `targetIsArray` | `Boolean` | yes |  |  | Make this option true if you want the target property to be an array that will expect multiple source objects. |

## Constraints

`REQUIRED_FIELD_MISSING`, `COLLATE_SOURCE_REQUIRED`, `COLLATE_TARGET_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
