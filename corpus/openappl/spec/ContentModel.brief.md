# ContentModel (brief)

**Level:** `chapter` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentModel.md](./ContentModel.md) · Ontology: [ContentModel in Part 1](../ontology/ContentModel.md)

A declarative content model generates storage objects, editorial APIs, publishing transitions, and headless delivery.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `contentBasics` | [`ContentModelBasics`](./ContentModelBasics.brief.md) | yes |  |  | Core identity of the content model: name (drives the auto DataObject prefix and the delivery route prefix), whether it is a singleton (exactly one live record |
| `fields` | [`ContentField`](./ContentField.brief.md)[] | no |  |  | The structured properties of this content — the content schema. |
| `bodySettings` | [`ContentBodySettings`](./ContentBodySettings.brief.md) | no |  |  | The rich-content body capability. |
| `childSettings` | [`ContentChildSettings`](./ContentChildSettings.brief.md) | no |  |  | The owned-children capability. |
| `mediaSettings` | [`ContentMediaSettings`](./ContentMediaSettings.brief.md) | no |  |  | The media capability — whether media assets (images, videos, documents, audio) can be attached to this content's media fields. |
| `routingSettings` | [`ContentRoutingSettings`](./ContentRoutingSettings.brief.md) | no |  |  | The public-delivery routing capability. |
| `localizationSettings` | [`ContentLocalizationSettings`](./ContentLocalizationSettings.brief.md) | no |  |  | The localization capability. |
| `publishingSettings` | [`ContentPublishingSettings`](./ContentPublishingSettings.brief.md) | no |  |  | The publishing-workflow capability. |
| `versioningSettings` | [`ContentVersioningSettings`](./ContentVersioningSettings.brief.md) | no |  |  | The revision-history capability. |
| `permissionSettings` | [`ContentPermissionSettings`](./ContentPermissionSettings.brief.md) | no |  |  | Editorial permissions: which project roles may edit content, which may run publish/archive transitions, which bypass all checks — and whether published content |
| `searchSettings` | [`ContentSearchSettings`](./ContentSearchSettings.brief.md) | no |  |  | The search capability. |
| `eventSettings` | [`ContentEventSettings`](./ContentEventSettings.brief.md) | no |  |  | Kafka content-lifecycle events supplement database-change events emitted by actual writes to synthesized objects. |
| `contentModeration` | [`ObjectModeration`](./ObjectModeration.brief.md) | no |  |  | Decision moderation of this model's editorial writes: an ObjectModeration block applied to the synthesized {name}Content object, and to {name}Item when |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `CONTENT_ANONYMOUS_WRITE`, `CONTENT_APPROVAL_NEEDS_ROLES`, `CONTENT_APPROVAL_REQUIRES_ENABLED`, `CONTENT_APPROVAL_RESET_REQUIRES_ENABLED`, `CONTENT_BLOCKS_FORMAT_MISMATCH`, `CONTENT_DEFAULT_LOCALE_NOT_IN_LOCALES`, `CONTENT_EDITORIAL_APIS_LANGUAGE_UNSUPPORTED`, `CONTENT_EMBEDDING_PROVIDER_NOT_FOUND`, `CONTENT_ENGAGEMENT_LANGUAGE_UNSUPPORTED`, `CONTENT_ENGAGEMENT_NEEDS_SLUG_ROUTE`, `CONTENT_FIELD_DUPLICATE`, `CONTENT_FIELD_RESERVED_NAME`, `CONTENT_LOCALIZATION_NO_LOCALES`, `CONTENT_LOCALIZED_FIELD_NEEDS_LOCALIZATION`, `CONTENT_MAX_VERSIONS_INVALID`, `CONTENT_MEDIA_BUCKET_NOT_FOUND`, `CONTENT_MEDIA_NEEDS_MEDIA_SETTINGS`, `CONTENT_MODEL_DATA_OBJECT_CONFLICT`, `CONTENT_MODEL_DUPLICATE_NAME`, `CONTENT_NO_PUBLISH_ROLES`, `CONTENT_REFERENCE_TARGET_NOT_FOUND`, `CONTENT_RICHTEXT_ALLOWLIST_FORMAT_MISMATCH`, `CONTENT_RICHTEXT_ALLOWLIST_INVALID`, `CONTENT_RICHTEXT_ALLOWLIST_LANGUAGE_UNSUPPORTED`, `CONTENT_SELECT_NEEDS_OPTIONS`, `CONTENT_SLUG_SOURCE_NOT_FOUND`, `CONTENT_SLUG_SOURCE_NOT_TEXT`, `CONTENT_TENANT_LEVEL_INERT`, `CONTENT_TENANT_LEVEL_LANGUAGE_UNSUPPORTED`, `CONTENT_WEBHOOK_DUPLICATE_NAME`, `CONTENT_WEBHOOK_INVALID_URL`, `CONTENT_WEBHOOK_NEEDS_LIFECYCLE_EVENTS`, `CONTENT_WEBHOOK_SECRET_PLACEHOLDER`

Messages and fixes: the full page.
