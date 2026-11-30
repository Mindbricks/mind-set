# JobStreamState (brief)

**Level:** `section` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStreamState.md](./JobStreamState.md) · Ontology: [JobStreamState in Part 1](../ontology/JobStreamState.md)

Configures a job stream's durable status record and result link.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `store` | `String` | no | `"db"` |  | Where the durable job record lives: `db` (default — a durable, queryable job-state row, mirroring the sys_computeEvent outbox precedent) or `redis` (fast |
| `resultLinkField` | `String` | no |  |  | Default name of the field carried in the terminal `ended` event that holds the result reference/link the frontend navigates to (e.g. `reportUrl`). |

## Constraints

No rule beyond the property types is attributed to this pattern.
