# IngestionSettings (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [IngestionSettings.md](./IngestionSettings.md) · Ontology: [IngestionSettings in Part 1](../ontology/IngestionSettings.md)

The write-path tuning for an EventStream (see the family's design record, §5).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `batchSize` | `Integer` | no | `200` |  | Number of records the ingest handler accumulates before flushing one batched insert to the hot store. |
| `flushIntervalMs` | `Integer` | no | `1000` |  | Maximum milliseconds a partial batch waits before it is flushed regardless of batchSize (so low-rate streams still land promptly). |
| `idempotencyKey` | `String` | no |  |  | Optional name of an eventSchema field used as the dedup/idempotency key. |
| `rateLimitPerSecond` | `Integer` | no |  |  | Optional per-client ingest rate cap (records/sec), enforced as a fixed per-second window in-memory per instance. |
| `loginRequired` | `Boolean` | no | `false` |  | When true, `POST /ingest/<stream>` requires a valid login token and answers an anonymous caller 401 LOGIN_REQUIRED. |
| `actorField` | `String` | no |  |  | Optional name of an eventSchema field the ingest handler stamps with the caller's session `userId`. |
| `sessionField` | `String` | no |  |  | Optional name of an eventSchema field the ingest handler stamps with the caller's session `sessionId`. |
| `tenantField` | `String` | no |  |  | [multi-tenant] Optional name of an eventSchema field that carries the tenant. |

## Constraints

No rule beyond the property types is attributed to this pattern.
