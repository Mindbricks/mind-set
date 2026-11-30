# JobStreamObservation (brief)

**Level:** `section` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStreamObservation.md](./JobStreamObservation.md) · Ontology: [JobStreamObservation in Part 1](../ontology/JobStreamObservation.md)

Configures reconnectable SSE observation and durable event replay for a job stream.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `channelName` | `String` | no |  |  | The SSE channel / event name the observation edge emits lifecycle frames on. |
| `reconnectable` | `Boolean` | no | `true` |  | When true (default), the per-job event outbox is retained so a refreshed SSE observation by jobId REPLAYS everything-since-cursor (queue phase OR api phase) |
| `relayTargetApiProgress` | `Boolean` | no | `false` |  | When true, the worker RELAYS the target BusinessApi's own SSE/progress events into the job outbox (use when the target is itself progress-emitting). |
| `retainEventsSeconds` | `Integer` | no | `86400` |  | How long (seconds) the durable per-job outbox events are retained for replay-on-reconnect after the job ends. |

## Constraints

No rule beyond the property types is attributed to this pattern.
