# GrpcCallRequest (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [GrpcCallRequest.md](./GrpcCallRequest.md) · Ontology: [GrpcCallRequest in Part 1](../ontology/GrpcCallRequest.md)

The request message for a `GrpcCallAction` — a list of proto-field-to-MScript mappings.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fields` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | The proto Request fields to send. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
