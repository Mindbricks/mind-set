# EventStreamReadSurface (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [EventStreamReadSurface.md](./EventStreamReadSurface.md) · Ontology: [EventStreamReadSurface in Part 1](../ontology/EventStreamReadSurface.md)

A generated read API over an EventStream's stores.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Read-surface identifier — the generated route suffix (`/<stream>/<name>`) and the asset-name-path. |
| `type` | `String` | no | `"latestN"` |  | The read archetype: `latestN` (last-N records for one partition from the hot store, ordered by the clustering column DESC — the default), `currentState` (the |
| `partitionParam` | `String` | no |  |  | The route/query parameter that supplies the partition value (e.g. `vehicleId`). |
| `rollup` | `String` | no |  |  | [analyticsRollup] Name of the analytics.rollups[] this surface reads. |
| `defaultLimit` | `Integer` | no | `50` |  | [latestN] Default number of records returned when the request omits a limit. |
| `maxLimit` | `Integer` | no | `1000` |  | [latestN] Hard cap on the returned record count (guards a hot-store scan). |
| `loginRequired` | `Boolean` | no | `true` |  | When true (default), the read route requires a valid login token. |
| `judgement` | [`DecisionPageJudgement`](./DecisionPageJudgement.brief.md) | no |  |  | [latestN] Optional judged page (DecisionPageJudgement): a decision provider reranks or filters the records this surface would answer, in one provider request |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
