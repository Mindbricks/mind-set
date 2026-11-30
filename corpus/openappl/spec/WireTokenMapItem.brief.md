# WireTokenMapItem (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [WireTokenMapItem.md](./WireTokenMapItem.md) · Ontology: [WireTokenMapItem in Part 1](../ontology/WireTokenMapItem.md)

A key-value pair whose name is a WIRE-PROTOCOL token (HTTP header or cookie name).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The wire token name (HTTP header or cookie name), sent verbatim on the request. |
| `value` | [`MScript`](./MScript.brief.md) | yes |  |  | The value of the data item, defined using MScript to allow dynamic expressions or literals. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_WIRE_TOKEN_NAME`

Messages and fixes: the full page.
