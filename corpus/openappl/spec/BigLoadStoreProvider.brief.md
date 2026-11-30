# BigLoadStoreProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [BigLoadStoreProvider.md](./BigLoadStoreProvider.md) · Ontology: [BigLoadStoreProvider in Part 1](../ontology/BigLoadStoreProvider.md)

A named big-load datastore provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `engine` | `BigLoadEngine` | no | `"cassandra"` | `cassandra`, `clickhouse`, `s3Parquet`, `spark` | The big-load datastore backend type. `cassandra` = write-optimized hot/time-series store (current-state + last-N + TTL); `clickhouse` = columnar OLAP analytics |
| `configuration` | [`BigLoadStoreConfig`](./BigLoadStoreConfig.brief.md) | no |  |  | Connection details for the store. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `BIGLOAD_STORE_LOOPBACK_ENDPOINT`, `BIGLOAD_STORE_MISSING_CONFIG`, `RETIRED_BIGLOAD_ENGINE`

Messages and fixes: the full page.
