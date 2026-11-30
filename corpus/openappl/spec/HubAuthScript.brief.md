# HubAuthScript (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubAuthScript.md](./HubAuthScript.md) · Ontology: [HubAuthScript in Part 1](../ontology/HubAuthScript.md)

An MScript-based authorization source for hub room access.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique identifier for this authorization script. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression that must evaluate to a boolean. |
| `hubRole` | `String` | no |  |  | The hub role assigned to the user if this script returns true. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
