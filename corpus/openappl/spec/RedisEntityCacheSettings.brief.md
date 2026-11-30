# RedisEntityCacheSettings (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RedisEntityCacheSettings.md](./RedisEntityCacheSettings.md) · Ontology: [RedisEntityCacheSettings in Part 1](../ontology/RedisEntityCacheSettings.md)

Configuration for Redis-based entity-level caching.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `EntityCache` | `const { EntityCache } = require("common")` | The Redis entity cache the generated dbLayer keeps: `new EntityCache(objectName)` then | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useEntityCaching` | `Boolean` | yes |  |  | Enables Redis entity caching for this object. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
