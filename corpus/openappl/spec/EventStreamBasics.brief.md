# EventStreamBasics (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [EventStreamBasics.md](./EventStreamBasics.md) · Ontology: [EventStreamBasics in Part 1](../ontology/EventStreamBasics.md)

The scalar identity + axes of an EventStream (the chapter's first section).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique stream identifier within the service. |
| `codeName` | `String` | no |  |  | Optional machine code name override. |
| `description` | `Text` | no |  |  | Optional human-readable description of what telemetry this stream carries. |
| `topic` | `String` | no |  |  | The Kafka topic the ingestion path publishes to (and the hot/cold/analytics consumers read). |
| `eventSchema` | [`EventStreamEventField`](./EventStreamEventField.brief.md)[] | no |  |  | The telemetry/event field shape the ingest API accepts and the hot row stores (EventStreamEventField[]). |
| `partitionKey` | `String` | yes |  |  | Name of the eventSchema field used as the storage partition key (e.g. `vehicleId`). |
| `clusteringKey` | `String` | no |  |  | Name of the eventSchema field rows are clustered/ordered by within a partition (typically the timestamp, e.g. `ts`). |
| `deliverySemantics` | `String` | no | `"atLeastOnce"` |  | Intended delivery-guarantee selector: atMostOnce, atLeastOnce (declared default), or exactlyOnce. |
| `maxInFlight` | `Integer` | no | `10000` |  | Back-pressure knob: the maximum number of un-flushed records the ingest handler buffers before it applies back-pressure. |
| `loadSheddingPriority` | `String` | no | `"normal"` |  | Drop order under aggregate pressure (low \| normal \| high \| critical, default normal): as the service's aggregate in-flight total (the sum of every stream's |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
