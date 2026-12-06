# PropertySlugSettings

**Level:** `section` · **Family:** [DataProperty](./families.md#dataproperty) (domain `DataObject`)

**Specification:** [PropertySlugSettings in Part 2](../spec/PropertySlugSettings.md)

How a String property becomes a native slug. Effect: (1) the property is made write-once (`allowUpdate: untilSet`; an `allowUpdate: false` stays); (2) a unique index named `<property>SlugUnique` is added over the slug and its scope (global, per tenant, or per parent property); (3) every create that leaves the slug unset mints it: `slugify(sourceFormula, { locale, maxLength })`, then the first free of `base`, `base-2`, `base-3`, ... in the scope; the unique index is the arbiter, so a create that loses a concurrent race is retried with the next suffix (at most 5 retries, then 409 SLUG_REMINT_EXHAUSTED); a slug the caller supplies is kept as is and a duplicate of it is the ordinary duplicate answer; (4) a `get<Object>By<Property>` api is added, a copy of the object's one get api that selects by the slug on `<route>/by-<property>/:<property>` (with `scope: parent`, by the parent and the slug on `<route>/by-<property>/:<parent>/:<property>`), so it has the same auth, ownership and tenant rules. The object must have exactly one authored get api that selects by id; the getters another framework pass adds, such as defaultChoice's, do not count (SLUG_GET_API_SOURCE_NOT_UNIQUE, SLUG_GET_API_SOURCE_UNSUPPORTED). nodejs and rust only so far (SLUG_SETTINGS_LANGUAGE_UNSUPPORTED). A slug never changes after it is set; slug history and redirects are a later stage.

## Contained in

- [DataProperty](./DataProperty.md) as `slugSettings`

Blueprint paths:

- `authentication.userProperties.slugSettings`
- `authentication.tenantProperties.slugSettings`
- `authentication.dataObjects.properties.slugSettings`
- `services.dataObjects.properties.slugSettings`

## Contains

No other pattern: every property is a value or a reference.

## References

- `parentProperty` names an instance of [DataProperty](./DataProperty.md) (type [PropRefer](./PropRefer.md))

## Referenced by

No property of another pattern names this pattern.
