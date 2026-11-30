# ComputeSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ComputeSettings.md](./ComputeSettings.md) · Ontology: [ComputeSettings in Part 1](../ontology/ComputeSettings.md)

Project-level compute-layer configuration (docs/ADR-calculation-layer.md §10).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `maxConcurrentJobs` | `Integer` | no |  |  | Upper bound on the number of ComputeJobs a host service runs concurrently across its worker pool. |
| `queueDepth` | `Integer` | no |  |  | Maximum number of submitted-but-not-yet-running jobs the ComputeQueue holds before applying backpressure (rejecting new submits). |
| `defaultResourceProfile` | [`ComputeResourceProfile`](./ComputeResourceProfile.brief.md) | no |  |  | The default ComputeResourceProfile applied to a ComputeJob that does not declare its own `resourceProfile`. |
| `pythonFreeThreaded` | `Boolean` | no | `false` |  | When true, Python compute hosts are generated against the free-threaded (no-GIL) 3.13+/3.14 interpreter as an opt-in (§8). |
| `gpuEnabled` | `Boolean` | no | `false` |  | Project-wide switch that permits scheduling of ComputeJobs whose `resourceProfile.gpuRequired` is true. |

## Constraints

No rule beyond the property types is attributed to this pattern.
