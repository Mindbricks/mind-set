# EtlPipelineBinding (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [EtlPipelineBinding.md](./EtlPipelineBinding.md) · Ontology: [EtlPipelineBinding in Part 1](../ontology/EtlPipelineBinding.md)

[P5b, defined-but-deferred] The Spark-offloaded data-cleaning/ETL stage of an EventStream.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the bigLoadProvidersSettings store whose engine is `spark` (a compute/ETL provider, added in Phase 5b). |
| `sourceTier` | `String` | no |  |  | The source tier the transform reads. v1 supports only `coldSink`, and only when the stream's `coldSink` is bound to an `s3Parquet` store: the Spark job reads |
| `sinkTier` | `String` | no |  |  | The sink tier the cleaned output is written to: `curatedStore` (empty = this default), `coldSink`, or `parquetLake`. v1 records the value but does not branch |
| `mode` | `String` | no | `"declarativeRules"` |  | How the cleanup is authored (mirrors ComputeJob.implementationMode): `declarativeRules` (default) = an ordered list of built-in cleanup rules codegen COMPILES |
| `rules` | [`CleaningRule`](./CleaningRule.brief.md)[] | no |  |  | [mode=declarativeRules] The ordered cleanup rules (CleaningRule[]) — validate / dedup / normalize / filter / cast / rename — codegen lowers into the Spark |
| `customScript` | `Text` | no |  |  | [mode=customScript] The advanced Spark script / embedded transform codegen embeds into the Spark job. |
| `schedule` | `String` | no |  |  | The trigger: a cron expression (batch cadence) OR `streamContinuous` (a long-running structured-streaming job). |
| `curatedStore` | `String` | no |  |  | [Phase 5b] Optional name of a bigLoadProvidersSettings s3Parquet store the CURATED (cleaned) output is written to when sinkTier=curatedStore. |
| `sinkObjectPrefix` | `String` | no |  |  | [Phase 5b] Optional S3 object prefix the curated cleaned Parquet output is written under (e.g. `vehiclePingCurated/`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
