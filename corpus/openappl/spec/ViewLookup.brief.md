# ViewLookup (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [ViewLookup.md](./ViewLookup.md) · Ontology: [ViewLookup in Part 1](../ontology/ViewLookup.md)

Defines a lookup operation in a DataView, typically used to enrich an object with a human-readable label or translated text from a dictionary index.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The name of the lookup field in the DataView output. |
| `lookupDict` | `String` | yes |  |  | Historical dictionary-index name for the already-deprecated DataView lookup feature. |
| `multiLang` | `Boolean` | yes |  |  | Historical multilingual selector for the already-deprecated DataView lookup feature. |
| `lookupKey` | `String` | yes |  |  | Historical source-key path for the already-deprecated DataView lookup feature. |
| `lookupValue` | `String` | yes |  |  | Historical dictionary-value field for the already-deprecated DataView lookup feature. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DICTIONARY_NOT_FOUND`

Messages and fixes: the full page.
