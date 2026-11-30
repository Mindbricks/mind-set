# VideoProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [VideoProvider.md](./VideoProvider.md) · Ontology: [VideoProvider in Part 1](../ontology/VideoProvider.md)

A named video-conference / live-broadcast provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `VideoProviderType` | no | `"native"` | 13 values, see [VideoProviderType](./VideoProvider.md#videoprovidertype) | The backend provider brand. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of provider-specific credentials and settings. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `VIDEO_PROVIDER_MISSING_CONFIGURATION`, `VIDEO_PROVIDER_NATIVE_HAS_CREDENTIALS`

Messages and fixes: the full page.
