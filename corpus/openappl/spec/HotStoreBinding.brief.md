# HotStoreBinding (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [HotStoreBinding.md](./HotStoreBinding.md) · Ontology: [HotStoreBinding in Part 1](../ontology/HotStoreBinding.md)

Binds an EventStream's hot store.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the bigLoadProvidersSettings store this hot store binds to (must match a projectSettings.bigLoadProvidersSettings.bigLoadStores[].name whose engine |
| `keyspace` | `String` | no |  |  | [cassandra] The keyspace the hot table lives in. |
| `table` | `String` | no |  |  | The hot table name. |
| `partitionColumn` | `String` | no |  |  | The CQL partition column. |
| `clusteringColumn` | `String` | no |  |  | The CQL clustering column (rows ordered within a partition). |
| `ttlSeconds` | `Integer` | no |  |  | Row TTL in seconds — Cassandra ages hot rows out automatically so the hot store stays small/fast (the full history lives in the cold sink, P4). 0 or absent = no |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
