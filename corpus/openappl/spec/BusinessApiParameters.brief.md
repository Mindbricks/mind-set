# BusinessApiParameters (brief)

**Level:** `chapter` · **Family:** [BusinessApiParameters](../ontology/families.md#businessapiparameters) (domain `BusinessApi`)

Full page: [BusinessApiParameters.md](./BusinessApiParameters.md) · Ontology: [BusinessApiParameters in Part 1](../ontology/BusinessApiParameters.md)

Parameter sources of a `BusinessApi` (section): custom `requestParameters` (validated request inputs fed into the workflow context) and `redisParameters` (values read from Redis into the context).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `requestParameters` | [`BusinessApiParameter`](./BusinessApiParameter.brief.md)[] | no |  |  | The full request shape of this API — every parameter the caller can supply, declared inline. |
| `redisParameters` | [`RedisApiParameter`](./RedisApiParameter.brief.md)[] | no |  |  | An array of parameters fetched from Redis based on dynamically computed keys. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
