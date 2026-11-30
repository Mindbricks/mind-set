# TabularTextOptions (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [TabularTextOptions.md](./TabularTextOptions.md) · Ontology: [TabularTextOptions in Part 1](../ontology/TabularTextOptions.md)

Serializer options for the text formats of a ROWS mode export.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `delimiter` | `String` | no |  |  | csv: the field delimiter, `,` by default; `;` is what a Turkish / German Excel expects. |
| `includeHeader` | `Boolean` | no | `true` |  | csv / tsv: write the header row. |
| `bom` | `Boolean` | no | `false` |  | csv / tsv / json / ndjson: prefix the file with a UTF-8 byte order mark. |
| `jsonWrapper` | `String` | no |  |  | json: wrap the array in an object under this key, e.g. `data` gives `{ "data": [ ... ] }`. |
| `pretty` | `Boolean` | no | `true` |  | json: indent the output. |

## Constraints

No rule beyond the property types is attributed to this pattern.
