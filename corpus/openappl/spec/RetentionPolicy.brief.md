# RetentionPolicy (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [RetentionPolicy.md](./RetentionPolicy.md) · Ontology: [RetentionPolicy in Part 1](../ontology/RetentionPolicy.md)

[P4 DONE] An EventStream's retention/rollup/archival cadence.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hotTtlSeconds` | `Integer` | no |  |  | Intended hot-store retention in seconds, mirroring HotStoreBinding.ttlSeconds. |
| `coldRetentionDays` | `Integer` | no |  |  | Cold-sink retention in days. 0/absent = retain indefinitely. |
| `rollupCron` | `String` | no |  |  | Cron expression for the rollup/archival cadence, e.g. `*/15 * * * *`. |
| `archiveToParquet` | `Boolean` | no | `false` |  | When true, the retention cron triggers the cold-archival-to-Parquet path (Phase 5). |

## Constraints

No rule beyond the property types is attributed to this pattern.
