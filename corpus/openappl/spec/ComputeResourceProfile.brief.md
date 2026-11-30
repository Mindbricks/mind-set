# ComputeResourceProfile (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ComputeResourceProfile.md](./ComputeResourceProfile.md) · Ontology: [ComputeResourceProfile in Part 1](../ontology/ComputeResourceProfile.md)

The resource envelope of a ComputeJob (docs/ADR-calculation-layer.md §9).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `cpuCores` | `Integer` | no |  |  | Number of CPU cores the job may use. |
| `memoryLimit` | `String` | no |  |  | Memory ceiling for the job, as a quantity string (e.g. `8Gi`, `512Mi`). |
| `timeout` | `String` | no |  |  | Wall-clock timeout for the job, as a duration string (e.g. `30m`, `2h`). |
| `concurrency` | `Integer` | no |  |  | How many instances of this job may run concurrently on a host, within the project-level maxConcurrentJobs bound. |
| `preferredLanguage` | `ServiceLanguage` | no |  | `nodejs`, `python`, `java`, `dotnet`, `golang`, `rust` | Preferred host language for this job (ServiceLanguage) — must be `rust` or `python`. |
| `gpuRequired` | `Boolean` | no | `false` |  | When true, the job must be scheduled on a GPU-capable host (requires projectSettings.computeSettings.gpuEnabled). |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
