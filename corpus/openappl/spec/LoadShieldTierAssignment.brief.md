# LoadShieldTierAssignment (brief)

**Level:** `subsection` · **Family:** [LoadShield](../ontology/families.md#loadshield) (domain `Service`)

Full page: [LoadShieldTierAssignment.md](./LoadShieldTierAssignment.md) · Ontology: [LoadShieldTierAssignment in Part 1](../ontology/LoadShieldTierAssignment.md)

One explicit shed-priority assignment: `{name?, api, action?, tier}`. `name` is the assignment's asset identity (derived from `api`/`action` when absent); `api` references a `businessLogic[]` BusinessApi (by `basics.apiOptions.name`) or an edge controller (by `edgeControllerOptions.functionName`) declared in THIS service; `action` optionally narrows the assignment to one action/operation of that API; `tier` is an integer 0-5 (0 = never shed — bypasses the queue entirely; 5 = first to shed under congestion).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | no |  |  | Optional asset identity for this assignment (the array-asset convention — WaitingRoomStage idiom). |
| `api` | `String` | yes |  |  | Name of the API this assignment tiers — a `businessLogic[].basics.apiOptions.name` BusinessApi or an `edgeControllers[].edgeControllerOptions.functionName` edge |
| `action` | `String` | no |  |  | Optional name of the specific action/operation on the target API this assignment narrows to, when the API exposes more than one. |
| `tier` | `Integer` | yes |  |  | The shed-priority tier: an integer 0-5. 0 = never shed (platform/health-critical — bypasses the shield queue entirely), 1 = auth-critical, 2 = core writes |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `LOADSHIELD_TIER_INVALID`

Messages and fixes: the full page.
