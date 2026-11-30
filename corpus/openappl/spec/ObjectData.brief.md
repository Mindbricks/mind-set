# ObjectData (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ObjectData.md](./ObjectData.md) · Ontology: [ObjectData in Part 1](../ontology/ObjectData.md)

Represents a single property assignment used when constructing a new object via `CreateObjectAction`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `key` | `String` | yes |  |  | The name of the property to assign on the created object (e.g., `status`, `createdBy`). |
| `value` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression used to compute the value assigned to this property. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
