# JobStreamTargetBinding (brief)

**Level:** `section` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStreamTargetBinding.md](./JobStreamTargetBinding.md) · Ontology: [JobStreamTargetBinding in Part 1](../ontology/JobStreamTargetBinding.md)

Binds a job stream to a processing BusinessApi in the same service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `api` | `String` | yes |  |  | Name of the processing BusinessApi this stream drives — a `businessLogic[].basics.apiOptions.name` declared in THIS service. |
| `action` | `String` | no |  |  | Optional name of the specific action/operation on the target BusinessApi the worker invokes, when the API exposes more than one. |
| `keepPublicRoute` | `Boolean` | no | `false` |  | Override the default suppression: when true, the target BusinessApi ALSO keeps its public REST route (in addition to the kafka worker controller). |
| `inputMapping` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript mapping the enqueue payload (the inputSchema fields) onto the target BusinessApi input. |
| `resultLinkField` | `String` | no |  |  | Optional name of the field on the target API result that holds the result reference/link carried in the terminal `ended` event (e.g. `reportUrl`). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
