# JobStreamInputField (brief)

**Level:** `subsection` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStreamInputField.md](./JobStreamInputField.md) · Ontology: [JobStreamInputField in Part 1](../ontology/JobStreamInputField.md)

One field of a JobStream's enqueue input schema: `name`, `type` and `required`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The input field name as it appears in the enqueue body and is mapped onto the target API input. |
| `type` | `DataTypes` | no | `"String"` | 16 values, see [DataTypes](./JobStreamInputField.md#datatypes) | The field DataType. |
| `required` | `Boolean` | no | `false` |  | When true, the enqueue handler rejects a body missing this field (400). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
