# DefaultChoice (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [DefaultChoice.md](./DefaultChoice.md) · Ontology: [DefaultChoice in Part 1](../ontology/DefaultChoice.md)

A default row per scope for a data object (`objectSettings.defaultChoice`).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `isActive` | `Boolean` | yes |  |  | Turns the default-row feature on for this object. |
| `inline` | `Boolean` | no | `true` |  | `true` (the default): the object belongs to a user and the default is a flag on the object's own rows, one per `scopeField` value. `false`: the object |
| `scopeField` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Inline mode only. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`, `DEFAULT_CHOICE_COLUMN_CONFLICT`, `DEFAULT_CHOICE_COLUMN_MANAGED`, `DEFAULT_CHOICE_LANGUAGE_UNSUPPORTED`, `DEFAULT_CHOICE_MANAGED_COLUMN_WRITTEN`, `DEFAULT_CHOICE_ON_SYSTEM_OBJECT`, `DEFAULT_CHOICE_RELATED_WITH_OWNER`, `DEFAULT_CHOICE_SCOPE_FIELD_IGNORED`, `DEFAULT_CHOICE_SCOPE_FIELD_NOT_FOUND`, `DEFAULT_CHOICE_SCOPE_MISSING`

Messages and fixes: the full page.
