# StreamSourceConfig (brief)

**Level:** `subsection` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [StreamSourceConfig.md](./StreamSourceConfig.md) · Ontology: [StreamSourceConfig in Part 1](../ontology/StreamSourceConfig.md)

Reserved: not read by the code generator yet.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sourceType` | `StreamSourceType` | yes |  | `libFunction`, `iteratorAction`, `sseRelay`, `wsRelay` | Reserved, not read by the code generator yet. |
| `libFunctionName` | `String` | no |  |  | Reserved source selector. |
| `iteratorAction` | `String` | no |  |  | Reserved source selector. |
| `relayUrl` | [`MScript`](./MScript.brief.md) | no |  |  | Reserved for future SSE/WebSocket relay URL selection. |
| `relayAuth` | [`MScript`](./MScript.brief.md) | no |  |  | Reserved for future relay authentication. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
