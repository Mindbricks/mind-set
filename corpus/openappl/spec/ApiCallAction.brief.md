# ApiCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ApiCallAction.md](./ApiCallAction.md) · Ontology: [ApiCallAction in Part 1](../ontology/ApiCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Calls an external or internal HTTP API during Business API execution.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiCallRequest` | [`HTTPRequest`](./HTTPRequest.brief.md) | yes |  |  | Configuration object defining the HTTP call. |
| `httpRequestPath` | [`WireKeyMapItem`](./WireKeyMapItem.brief.md)[] | no |  |  | Values for the `{name}` placeholders in the PATH of `apiCallRequest.httpRequestUrl`, e.g. `https://api.example.com/v1/projects/{projectId}/stats` |
| `isArray` | `Boolean` | yes |  |  | If true, the result is expected to be an array and will be treated as such during response and context processing. |
| `apiFetchProperty` | `String` | no |  |  | Used when the response is a complex object but only one specific property is needed. |
| `signBody` | `Boolean` | no | `false` |  | When true, the outbound request body is signed with the project's Ed25519 private key. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
