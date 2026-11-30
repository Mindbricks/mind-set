# WaitingRoomStage (brief)

**Level:** `subsection` · **Family:** [WaitingRoom](../ontology/families.md#waitingroom) (domain `Service`)

Full page: [WaitingRoomStage.md](./WaitingRoomStage.md) · Ontology: [WaitingRoomStage in Part 1](../ontology/WaitingRoomStage.md)

Defines one Redis admission stage with a rate ceiling, optional rate floor and capacity.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | no |  |  | Optional human-readable name for this room/stage (e.g. `lobby`, `preCheckout`). |
| `admissionRatePerSecond` | `Integer` | yes |  |  | The CEILING on waiters per second the metered promoter advances INTO this room from the previous room's front (the final room's rate = the effective admission |
| `minAdmissionRatePerSecond` | `Integer` | no |  |  | Optional FLOOR on waiters per second for the adaptive promoter: under sustained database saturation the closed-loop controller never lowers the effective drain |
| `capacity` | `Integer` | no |  |  | Optional maximum number of waiters allowed to occupy this room at once (a ceiling on the in-flight set). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
