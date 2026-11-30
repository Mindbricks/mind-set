# ContentModelBasics (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentModelBasics.md](./ContentModelBasics.md) · Ontology: [ContentModelBasics in Part 1](../ontology/ContentModelBasics.md)

Core identity of the content model.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique content model identifier within the service. |
| `description` | `Text` | no |  |  | Human-readable description of what this content is and who edits it. |
| `singleton` | `Boolean` | no | `false` |  | When true, one live content record exists per locale, and the content create guard rejects a second record. |
| `editorialApis` | `ContentEditorialApis` | no | `"generated"` | `generated`, `none` | Generated (default) emits role-gated editorial APIs for content, children and version reads, plus nodejs reorder/restoreVersion operations. |
| `contentIsInTenantLevel` | `Boolean` | no | `false` |  | Multi-tenant projects only: true makes this model TENANT level, each tenant's own private content; false (the default) keeps it SAAS level, general content |
| `contentDataObjectName` | `String` | no |  |  | Override name for the synthesized content DataObject. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
