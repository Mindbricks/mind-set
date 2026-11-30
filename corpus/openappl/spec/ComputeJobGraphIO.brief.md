# ComputeJobGraphIO (brief)

**Level:** `section` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeJobGraphIO.md](./ComputeJobGraphIO.md) · Ontology: [ComputeJobGraphIO in Part 1](../ontology/ComputeJobGraphIO.md)

Graph I/O ends for a ComputeJob (docs/ADR-graph-database-layer.md §12). `reads` feeds a GraphQuery result into the recipe; `writes` persists computed edges back into the graph.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the graphProvider this job reads from / writes to (must match a projectSettings.graphProvidersSettings.graphProviders[].name). |
| `reads` | [`GraphIORead`](./GraphIORead.brief.md) | no |  |  | Optional graph input (GraphIORead) — a GraphQuery by name whose result subgraph feeds the recipe (e.g. the VIEWED subgraph for a recommendation job). |
| `writes` | [`GraphIOWrite`](./GraphIOWrite.brief.md) | no |  |  | Optional computed-edge output (GraphIOWrite) — a projected relationship type written back via the §6 write path (e.g. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
