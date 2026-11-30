# InterProjectCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [InterProjectCallAction.md](./InterProjectCallAction.md) · Ontology: [InterProjectCallAction in Part 1](../ontology/InterProjectCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Calls a Business API in a linked sibling project in the same organization.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetProject` | `String` | yes |  |  | The linked sibling project that exposes the target Business API. |
| `targetApi` | `String` | yes |  |  | The name of the Business API published by the sibling project to call. |
| `apiParameters` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | A list of key-value MScript expressions passed as input parameters to the target API. |
| `responseProperty` | `String` | no |  |  | If defined, only the specified property will be extracted from the target API response; otherwise the full response body is stored. |
| `isArray` | `Boolean` | yes |  |  | If true, the result is expected to be an array. |
| `forwardCallerToken` | `Boolean` | yes |  |  | When `true`, the caller forwards the inbound end-user's identity to the sibling project alongside the cross-project M2M trust token: the raw caller bearer rides |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `API_NOT_FOUND`, `SIBLING_AMBIGUOUS`, `SIBLING_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
