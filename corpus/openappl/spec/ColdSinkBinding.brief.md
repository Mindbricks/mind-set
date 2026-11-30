# ColdSinkBinding (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [ColdSinkBinding.md](./ColdSinkBinding.md) · Ontology: [ColdSinkBinding in Part 1](../ontology/ColdSinkBinding.md)

[P4 DONE; s3Parquet=P5] Binds an EventStream's durable/archival sink for the full append-only history.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the bigLoadProvidersSettings store the cold history is written to (engine cassandra or s3Parquet). |
| `table` | `String` | no |  |  | [cassandra] The append table name. [s3Parquet] ignored (objects keyed under the provider prefix). |
| `objectPrefix` | `String` | no |  |  | [s3Parquet] Key prefix under which Parquet objects are written (e.g. `vehicle-pings/`). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
