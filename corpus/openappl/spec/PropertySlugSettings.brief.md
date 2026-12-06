# PropertySlugSettings (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertySlugSettings.md](./PropertySlugSettings.md) · Ontology: [PropertySlugSettings in Part 1](../ontology/PropertySlugSettings.md)

How a String property becomes a native slug.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sourceFormula` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript evaluated against the record being created: `this.<property>` reads the create payload (for example `this.title`, or `this.title + ' ' + this.year`). |
| `locale` | `String` | no |  |  | Locale of the slugify transliteration, a primary language subtag such as `tr` or `de` (`tr-TR` works too). `tr` folds both i letters to `i` and drops |
| `scope` | `SlugScope` | no | `null` | `global`, `tenant`, `parent` | Where the slug must be unique (SlugScope): `global` (across the whole object), `tenant` (per tenant, on a tenant-level object), or `parent` (per value |
| `parentProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | With `scope: parent`, the property of the same object whose value scopes the slug (for example `publisherId`: two publishers may each have a `poems` list). |
| `maxLength` | `Integer` | no | `80` |  | Longest base slug, in characters, cut on a word boundary before a suffix is added (a `-2` suffix may add up to a few characters). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `VALUE_OUT_OF_RANGE`, `INVALID_PROP_REFER_FORMAT`, `SLUG_GET_API_SOURCE_NOT_UNIQUE`, `SLUG_GET_API_SOURCE_UNSUPPORTED`, `SLUG_SCOPE_INVALID`, `SLUG_SETTINGS_LANGUAGE_UNSUPPORTED`, `SLUG_SETTINGS_PROPERTY_CONFLICT`, `SLUG_SOURCE_INVALID`

Messages and fixes: the full page.
