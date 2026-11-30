# WriteToRedisAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [WriteToRedisAction.md](./WriteToRedisAction.md) · Ontology: [WriteToRedisAction in Part 1](../ontology/WriteToRedisAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Writes a value to Redis under a computed key.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `redisKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that resolves to the Redis key where the message will be stored. |
| `message` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the value to store. |
| `ttl` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression that evaluates to a time-to-live in seconds. |

## Constraints

`REQUIRED_FIELD_MISSING`, `REDIS_KEY_REQUIRED`, `REDIS_MESSAGE_REQUIRED`, `REDIS_TTL_BELOW_ONE_SECOND`, `REDIS_TTL_NOT_NUMERIC`, `REDIS_TTL_TYPE_COERCED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
