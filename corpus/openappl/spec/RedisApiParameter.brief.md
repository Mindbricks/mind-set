# RedisApiParameter (brief)

**Level:** `section` · **Family:** [BusinessApiParameters](../ontology/families.md#businessapiparameters) (domain `BusinessApi`)

Full page: [RedisApiParameter.md](./RedisApiParameter.md) · Ontology: [RedisApiParameter in Part 1](../ontology/RedisApiParameter.md)

Defines a parameter whose value is fetched from Redis before Business API execution begins.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The name under which the Redis value will be stored in the context. |
| `type` | `DataTypes` | yes |  | 16 values, see [DataTypes](./RedisApiParameter.md#datatypes) | The expected data type for the Redis value (e.g., String, Boolean, Object). |
| `required` | `Boolean` | yes |  |  | If true, the API will throw an error if the Redis key is missing or the value is null. |
| `defaultValue` | [`MScript`](./MScript.brief.md) | no |  |  | Optional fallback if the Redis lookup fails — an MScript expression evaluated at request time (not a raw literal). |
| `redisKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the Redis key from which to read the value. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
