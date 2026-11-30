# EdgeControllerOptions (brief)

**Level:** `section` · **Family:** [EdgeController](../ontology/families.md#edgecontroller) (domain `Service`)

Full page: [EdgeControllerOptions.md](./EdgeControllerOptions.md) · Ontology: [EdgeControllerOptions in Part 1](../ontology/EdgeControllerOptions.md)

Options that define the execution behavior of the edge controller, including the function to call and login requirement.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `functionName` | `String` | yes |  |  | The name of the function defined in the service library that will handle this controller's logic. |
| `M2MAllowed` | `Boolean` | no | `false` |  | If true, this edge controller accepts machine callers: a service token sent as `x-m2m-token` (an `Authorization: Bearer` is accepted only when it verifies |
| `loginRequired` | `Boolean` | no | `true` |  | Whether the caller must be logged in to access this edge route. |
| `loadShedTier` | `Integer` | no |  |  | Optional shed-priority tier (integer 0-5) this edge controller declares for itself when the owning service runs a `loadShield` (0 = never shed; 5 = first |

## Constraints

`REQUIRED_FIELD_MISSING`, `EDGE_FUNCTION_NAME_INVALID`, `EDGE_PUBLIC_ENDPOINT`

Messages and fixes: the full page.
