# WireKeyMapItem (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [WireKeyMapItem.md](./WireKeyMapItem.md) · Ontology: [WireKeyMapItem in Part 1](../ontology/WireKeyMapItem.md)

A key-value pair whose name is a WIRE key (URL query parameter name or JSON body key).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The wire key name (query parameter name or JSON body key), sent verbatim on the request (query names URL-encoded, body keys JSON-escaped). |
| `value` | [`MScript`](./MScript.brief.md) | yes |  |  | The value of the data item, defined using MScript to allow dynamic expressions or literals. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_WIRE_KEY_NAME`

Messages and fixes: the full page.
