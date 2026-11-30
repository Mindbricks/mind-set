# ElasticLogField (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ElasticLogField.md](./ElasticLogField.md) · Ontology: [ElasticLogField in Part 1](../ontology/ElasticLogField.md)

One mapping field of an ElasticLog — becomes an Elasticsearch mapping property of the given type.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The field name as it appears in the ES mapping and in the logged object. |
| `type` | `ElasticLogFieldType` | no | `"keyword"` | 9 values, see [ElasticLogFieldType](./ElasticLogField.md#elasticlogfieldtype) | The Elasticsearch field type. 'keyword' = exact-match string; 'text' = full-text analyzed; 'long'/'double' = numeric; 'boolean'; 'date'; 'object' = free-form |
| `filterable` | `Boolean` | no | `false` |  | When true, this field is intended to be used in admin search filters (exact-match / range). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
