# ReadFromRedisAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ReadFromRedisAction.md](./ReadFromRedisAction.md) · Ontology: [ReadFromRedisAction in Part 1](../ontology/ReadFromRedisAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Reads a value from Redis using a dynamically computed key and writes the result into the context under a specified property name (contextPropertyName).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `redisKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the Redis key to fetch. |

## Constraints

`REQUIRED_FIELD_MISSING`, `REDIS_KEY_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
