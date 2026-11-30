# HubCustomMessageType (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubCustomMessageType.md](./HubCustomMessageType.md) · Ontology: [HubCustomMessageType in Part 1](../ontology/HubCustomMessageType.md)

Defines a custom (app-specific) message type for the hub.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique name for this custom message type. |
| `description` | `String` | no |  |  | Human-readable description of what this message type represents and when it is used. |
| `fields` | [`HubCustomField`](./HubCustomField.brief.md)[] | no |  |  | Typed fields that make up this custom message type's content schema. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
