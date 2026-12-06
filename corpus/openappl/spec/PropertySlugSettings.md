# PropertySlugSettings

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

**Ontology:** [PropertySlugSettings in Part 1](../ontology/PropertySlugSettings.md)

How a String property becomes a native slug. Effect: (1) the property is made write-once (`allowUpdate: untilSet`; an `allowUpdate: false` stays); (2) a unique index named `<property>SlugUnique` is added over the slug and its scope (global, per tenant, or per parent property); (3) every create that leaves the slug unset mints it: `slugify(sourceFormula, { locale, maxLength })`, then the first free of `base`, `base-2`, `base-3`, ... in the scope; the unique index is the arbiter, so a create that loses a concurrent race is retried with the next suffix (at most 5 retries, then 409 SLUG_REMINT_EXHAUSTED); a slug the caller supplies is kept as is and a duplicate of it is the ordinary duplicate answer; (4) a `get<Object>By<Property>` api is added, a copy of the object's one get api that selects by the slug on `<route>/by-<property>/:<property>` (with `scope: parent`, by the parent and the slug on `<route>/by-<property>/:<parent>/:<property>`), so it has the same auth, ownership and tenant rules. The object must have exactly one authored get api that selects by id; the getters another framework pass adds, such as defaultChoice's, do not count (SLUG_GET_API_SOURCE_NOT_UNIQUE, SLUG_GET_API_SOURCE_UNSUPPORTED). nodejs and rust only so far (SLUG_SETTINGS_LANGUAGE_UNSUPPORTED). A slug never changes after it is set; slug history and redirects are a later stage.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `sourceFormula` | [`MScript`](./MScript.md) | yes |  |  | MScript kind `code` | MScript evaluated against the record being created: `this.<property>` reads the create payload (for example `this.title`, or `this.title + ' ' + this.year`). Its result is turned into a slug by the shared slugify helper. It may read only properties of the same object (SLUG_SOURCE_INVALID). A source that yields no letter or digit falls back to the object name as the base (`book`, `book-2`, ...). |
| `locale` | `String` | no |  |  |  | Locale of the slugify transliteration, a primary language subtag such as `tr` or `de` (`tr-TR` works too). `tr` folds both i letters to `i` and drops the Turkish marks; `de` spells umlauts out (`ae`, `oe`, `ue`, `ss`). Null uses the fallback map only. |
| `scope` | `SlugScope` | no | `null` | `global`, `tenant`, `parent` |  | Where the slug must be unique (SlugScope): `global` (across the whole object), `tenant` (per tenant, on a tenant-level object), or `parent` (per value of `parentProperty`). Null picks `tenant` on a tenant-level object and `global` otherwise. A tenant-level object's unique indexes are always per tenant, so `global` there is refused (SLUG_SCOPE_INVALID), as is `tenant` on an object that is not tenant-level. |
| `parentProperty` | [`PropRefer`](./PropRefer.md) | no |  |  | names a [DataProperty](./DataProperty.md) | With `scope: parent`, the property of the same object whose value scopes the slug (for example `publisherId`: two publishers may each have a `poems` list). Required for `parent`, ignored otherwise (SLUG_SCOPE_INVALID). |
| `maxLength` | `Integer` | no | `80` |  | min 8, max 200 | Longest base slug, in characters, cut on a word boundary before a suffix is added (a `-2` suffix may add up to a few characters). Default 80; between 8 and 200. |

## Constraints

Property rules:

- `sourceFormula` must be present. (`REQUIRED_FIELD_MISSING`)
- `scope` must be one of the allowed values (compared case-insensitively). (`INVALID_ENUM_VALUE`)
- `maxLength` must be between 8 and 200. (`VALUE_OUT_OF_RANGE`)
- `parentProperty` must be a well-formed [`PropRefer`](./PropRefer.md) (a property of a data object). (`INVALID_PROP_REFER_FORMAT`)

Pattern rules:

| Code | Severity | Rule |
| --- | --- | --- |
| `SLUG_GET_API_SOURCE_NOT_UNIQUE` | error |  |
| `SLUG_GET_API_SOURCE_UNSUPPORTED` | error | slugSettings on …: … would be a copy of … that selects by …, but …. |
| `SLUG_SCOPE_INVALID` | error | slugSettings on …: …. |
| `SLUG_SETTINGS_LANGUAGE_UNSUPPORTED` | error | slugSettings on … cannot be generated for …: the slug minter and its database-arbitrated retry are implemented by … so far, so the column would never be filled. |
| `SLUG_SETTINGS_PROPERTY_CONFLICT` | error | slugSettings on …: …. |
| `SLUG_SOURCE_INVALID` | error | slugSettings on …: …. |
