# InteractionSource (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [InteractionSource.md](./InteractionSource.md) · Ontology: [InteractionSource in Part 1](../ontology/InteractionSource.md)

A resolved descriptor of interaction records with known roles (recommendation ADR section 2).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A unique name of this source among the object's sources; a list's evidence names it in `source`. |
| `from` | `InteractionSourceOrigin` | no | `"declared"` | `pattern`, `declared` | Where the descriptor comes from (InteractionSourceOrigin). |
| `pattern` | `InteractionSourcePattern` | no |  | `shoppingCart`, `checkout`, `invoicing`, `subscription`, `visits`, `videoAttendance`, `hubMessages` | For a `from: pattern` descriptor: the publishing pattern (InteractionSourcePattern). |
| `patternTarget` | `String` | no |  |  | For a `from: pattern` descriptor: which instance of the pattern, when the service has several (a cart config name, a visit-tracked object name). |
| `eventObject` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | For a `from: declared` source: the data object whose rows are the interaction records (an order line, a play event). |
| `itemProperty` | `String` | yes |  |  | Property path, on the event object, to the item key. |
| `itemLookup` | `String` | no | `"id"` |  | The item object's property the item key matches. |
| `groupProperty` | `String` | no |  |  | Property path to the group that `together` means: a basket, a session, a conversation. |
| `actorProperty` | `String` | no |  |  | Property path to the actor: a user id or an anonymous session key. |
| `timeProperty` | `String` | no |  |  | Property path to the interaction time. |
| `signal` | `String` | yes |  |  | The signal label of these interactions (`ordered`, `purchase`, `view`, `read`, `attend`, ...). |
| `validWhen` | [`MScript`](./MScript.brief.md) | no |  |  | A where-clause (MScript query) selecting the records that count, e.g. `({ status: ['placed', 'shipped'] })`. |
| `weightProperty` | `String` | no |  |  | Property path to an optional interaction strength, e.g. a line quantity. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
