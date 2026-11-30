# Package (brief)

**Level:** `subsection` · **Family:** [ServiceSettings](../ontology/families.md#servicesettings) (domain `Service`)

Full page: [Package.md](./Package.md) · Ontology: [Package in Part 1](../ontology/Package.md)

A unified, language-agnostic third-party package dependency declaration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `manager` | `PackageManager` | yes |  | 10 values, see [PackageManager](./Package.md#packagemanager) | The package manager / language ecosystem this dependency belongs to. |
| `name` | `String` | yes |  |  | The manager-native package identifier. |
| `version` | `String` | yes |  |  | The version constraint for the package. |
| `importAs` | `String` | no |  |  | Intended package binding alias, generalizing npm defaultImportConst. |
| `options` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Optional manager-specific extras as key/value pairs (e.g. cargo `features`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_NO_SPACE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
