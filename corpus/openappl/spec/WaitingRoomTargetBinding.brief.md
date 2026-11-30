# WaitingRoomTargetBinding (brief)

**Level:** `section` · **Family:** [WaitingRoom](../ontology/families.md#waitingroom) (domain `Service`)

Full page: [WaitingRoomTargetBinding.md](./WaitingRoomTargetBinding.md) · Ontology: [WaitingRoomTargetBinding in Part 1](../ontology/WaitingRoomTargetBinding.md)

Binds the PUBLIC BusinessApi a WaitingRoom fronts (section): the target `api` name (a businessLogic[] BusinessApi in THIS service) + `action`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `api` | `String` | yes |  |  | Name of the PUBLIC BusinessApi this room fronts — a `businessLogic[].basics.apiOptions.name` declared in THIS service. |
| `action` | `String` | no |  |  | Optional name of the specific action/operation on the target BusinessApi the admission token authorizes, when the API exposes more than one. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
