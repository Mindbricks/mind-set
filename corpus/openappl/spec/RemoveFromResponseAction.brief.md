# RemoveFromResponseAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [RemoveFromResponseAction.md](./RemoveFromResponseAction.md) · Ontology: [RemoveFromResponseAction in Part 1](../ontology/RemoveFromResponseAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Removes one or more properties from the final API response before it is returned to the client.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `properties` | `String`[] | no |  |  | An array of property names (strings) that will be removed from the final API response. |
| `applyToListRows` | `Boolean` | no | `false` |  | List responses only. |
| `itemName` | `String` | no |  |  | List-row redaction only. |
| `rowCondition` | [`MScript`](./MScript.brief.md) | no |  |  | List-row redaction only. |

## Constraints

`PROPERTIES_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
