# ContentField (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentField.md](./ContentField.md) · Ontology: [ContentField in Part 1](../ontology/ContentField.md)

One structured property of a content model (or of its child items).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The field name as it appears in the content record and the delivery API. |
| `type` | `ContentFieldType` | no | `"shortText"` | 17 values, see [ContentFieldType](./ContentField.md#contentfieldtype) | The content field type, mapped to a storage type at synthesis: shortText→String, longText→Text, richText→Text (HTML, sanitized on every write and on public |
| `required` | `Boolean` | no | `false` |  | When true, the field must be present for the record to be SAVED (draft included). |
| `requiredToPublish` | `Boolean` | no | `false` |  | When true, the field may be empty on a draft but must be filled before the record can be PUBLISHED (checked by the publish transition). |
| `isList` | `Boolean` | no | `false` |  | When true, the field holds an ordered list of its type (a gallery of media, a list of tags, multiple references). |
| `localized` | `Boolean` | no | `false` |  | When true AND the model's localizationSettings is enabled, this field differs per locale variant; unlocalized fields are mirrored from the default-locale |
| `unique` | `Boolean` | no | `false` |  | When true, the field value must be unique across the model's records (per locale when localized). |
| `filterable` | `Boolean` | no | `false` |  | When true, the field is exposed as a filter parameter on the delivery list/search routes and indexed in the database. |
| `searchable` | `Boolean` | no | `true` |  | When true (default), the field participates in the delivery full-text search (text-typed fields only; non-text types ignore this flag). |
| `defaultValue` | `Any` | no |  |  | Optional default value applied when the field is absent at create time. |
| `selectOptions` | `String`[] | no |  |  | The allowed values for select / multiSelect fields. |
| `referenceContentModel` | `String` | no |  |  | For reference fields: the name of a content model in the SAME service. |
| `description` | `Text` | no |  |  | Human-readable description of the field, surfaced in the editorial UI and the generated docs. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
