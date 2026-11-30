# JobStream (brief)

**Level:** `chapter` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStream.md](./JobStream.md) · Ontology: [JobStream in Part 1](../ontology/JobStream.md)

An async-job-orchestration pattern (docs/ADR-async-job-orchestration-patterns.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `streamBasics` | [`JobStreamBasics`](./JobStreamBasics.brief.md) | yes |  |  | The job stream's scalar identity + axes (JobStreamBasics): name/codeName/description, the Kafka job (work) topic, the optional partition key for worker |
| `targetApi` | [`JobStreamTargetBinding`](./JobStreamTargetBinding.brief.md) | yes |  |  | Binds the processing BusinessApi this stream drives (JobStreamTargetBinding): the target's `api` name (a businessLogic[] BusinessApi in THIS service) + |
| `observation` | [`JobStreamObservation`](./JobStreamObservation.brief.md) | no |  |  | The reconnectable SSE + durable-outbox observation config (JobStreamObservation): the SSE channel/event name, retention of the per-job outbox (so a reconnect |
| `jobState` | [`JobStreamState`](./JobStreamState.brief.md) | no |  |  | The durable job record (JobStreamState): the status lifecycle (queued→started→[progress]→ended), the store (DB by default), and the field on the `ended` event |
| `access` | [`JobStreamAccess`](./JobStreamAccess.brief.md) | no |  |  | Who may enqueue a job, and who may observe or snapshot one (JobStreamAccess). |

## Constraints

`REQUIRED_FIELD_MISSING`, `JOBSTREAM_ENQUEUE_ACCESS_CONTRADICTS_CALLER_KIND`, `JOBSTREAM_ENQUEUE_ACCESS_UNKNOWN`, `JOBSTREAM_ENQUEUE_ACCESS_WEAKENS_TARGET`, `JOBSTREAM_PARTITION_KEY_UNKNOWN`, `JOBSTREAM_REQUIRES_SQL`, `JOBSTREAM_TARGET_API_MISSING`, `JOBSTREAM_TARGET_API_UNKNOWN`

Messages and fixes: the full page.
