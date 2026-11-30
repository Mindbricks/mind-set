# BigLoadStoreConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [BigLoadStoreConfig.md](./BigLoadStoreConfig.md) · Ontology: [BigLoadStoreConfig in Part 1](../ontology/BigLoadStoreConfig.md)

Big-load datastore connection credentials and defaults.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `contactPoints` | `String` | no |  |  | [cassandra] Comma-separated host:port contact points. `localhost`, `127.0.0.1`, and `[::1]` are local-development-only endpoints (for example, FARM |
| `localDataCenter` | `String` | no |  |  | [cassandra] The local data-center name the driver pins to, e.g. `datacenter1`. |
| `keyspace` | `String` | no |  |  | [cassandra] The keyspace the big-load tables live in, baked into generated stream descriptors. |
| `url` | `String` | no |  |  | [clickhouse] The HTTP endpoint. `localhost`, `127.0.0.1`, and `[::1]` are local-development-only endpoints (for example, FARM `http://localhost:18123`); leave |
| `database` | `String` | no |  |  | [clickhouse] The database the analytics tables live in. |
| `username` | `String` | no |  |  | [cassandra\|clickhouse] The store username (e.g. cassandra `cassandra`, clickhouse `default`). |
| `password` | `String` | no |  |  | [cassandra\|clickhouse] The store password. |
| `bucket` | `String` | no |  |  | [s3Parquet] The S3 bucket name for the cold Parquet archive. |
| `region` | `String` | no |  |  | [s3Parquet] The S3 region, e.g. `us-east-1`. |
| `prefix` | `String` | no |  |  | [s3Parquet] Optional key prefix under which Parquet objects are written. |
| `endpoint` | `String` | no |  |  | [s3Parquet] Optional S3-compatible endpoint (Cloudflare R2 / SeaweedFS / MinIO). |
| `accessKeyId` | `String` | no |  |  | [s3Parquet] The S3 access key id. |
| `secretAccessKey` | `String` | no |  |  | [s3Parquet] The S3 secret access key. |
| `host` | `String` | no |  |  | Reserved legacy field; the redis big-load engine is retired and has no runtime. |
| `port` | `Integer` | no |  |  | Reserved legacy field; the redis big-load engine is retired and has no runtime. |
| `livyUrl` | `String` | no |  |  | [spark] The Apache Livy REST endpoint the cleaningPipeline orchestration client submits/polls batches against, e.g. `http://localhost:18998`. |

## Constraints

No rule beyond the property types is attributed to this pattern.
