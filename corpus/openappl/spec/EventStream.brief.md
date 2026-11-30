# EventStream (brief)

**Level:** `chapter` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [EventStream.md](./EventStream.md) · Ontology: [EventStream in Part 1](../ontology/EventStream.md)

Declares a high-throughput event pipeline with ingestion, storage and read surfaces.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `streamBasics` | [`EventStreamBasics`](./EventStreamBasics.brief.md) | yes |  |  | The stream's scalar identity + axes (EventStreamBasics): name/codeName, the Kafka topic, the event/telemetry schema (the field shape the ingest API accepts) |
| `ingestion` | [`IngestionSettings`](./IngestionSettings.brief.md) | no |  |  | The write path (IngestionSettings): batch size + flush interval for the async batched insert, optional idempotency/dedup key, optional ingest rate limit |
| `hotStore` | [`HotStoreBinding`](./HotStoreBinding.brief.md) | yes |  |  | Binds the hot store (HotStoreBinding): the bigLoadProvidersSettings provider name (engine cassandra), the table/keyspace, the partition + clustering columns |
| `coldSink` | [`ColdSinkBinding`](./ColdSinkBinding.brief.md) | no |  |  | [P4 DONE; s3Parquet=P5] Binds the durable/archival sink for the full append-only history (ColdSinkBinding): a bigLoadProvidersSettings provider name (cassandra |
| `analytics` | [`AnalyticsBinding`](./AnalyticsBinding.brief.md) | no |  |  | [P4 DONE] Binds the analytics store + declares rollups/windowed aggregations (AnalyticsBinding): a bigLoadProvidersSettings clickhouse provider name + |
| `retention` | [`RetentionPolicy`](./RetentionPolicy.brief.md) | no |  |  | [P4 DONE] Hot TTL / cold retention / rollup cadence / archival trigger (RetentionPolicy), driving a generated retention cron that prunes cold rows older than |
| `readSurfaces` | [`EventStreamReadSurface`](./EventStreamReadSurface.brief.md)[] | no |  |  | The generated read APIs over the stores (EventStreamReadSurface[]). |
| `cleaningPipeline` | [`EtlPipelineBinding`](./EtlPipelineBinding.brief.md) | no |  |  | [P5b, defined-but-deferred] The Spark-offloaded ETL cleaning stage (EtlPipelineBinding, §4.1) — the transform runs on an EXTERNAL Spark cluster, NEVER |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `EVENTSTREAM_CLEANING_SOURCE_NOT_S3PARQUET`, `EVENTSTREAM_CLEANING_SOURCE_TIER_UNSUPPORTED`, `EVENTSTREAM_CLUSTERING_KEY_UNKNOWN`, `EVENTSTREAM_IDEMPOTENCY_KEY_UNKNOWN`, `EVENTSTREAM_INGEST_OPEN_MULTI_TENANT`, `EVENTSTREAM_NOT_TENANT_SCOPED`, `EVENTSTREAM_PARTITION_KEY_UNKNOWN`, `EVENTSTREAM_PARTITION_REQUIRED`, `EVENTSTREAM_PROVIDER_MISSING`, `EVENTSTREAM_PROVIDER_UNKNOWN`, `EVENTSTREAM_READSURFACE_PARTITION_UNKNOWN`, `EVENTSTREAM_STAMP_FIELD_SHARED`, `EVENTSTREAM_STAMP_FIELD_UNKNOWN`, `EVENTSTREAM_TENANT_FIELD_SINGLE_TENANT`, `EVENTSTREAM_TENANT_ROLLUP_NOT_PARTITION`

Messages and fixes: the full page.
