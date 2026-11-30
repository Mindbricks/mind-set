# ContentPublishingSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentPublishingSettings.md](./ContentPublishingSettings.md) · Ontology: [ContentPublishingSettings in Part 1](../ontology/ContentPublishingSettings.md)

The publishing-workflow capability.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `schedulingEnabled` | `Boolean` | no | `false` |  | When true, records may carry 'publishAt' / 'unpublishAt' timestamps and the content scheduler flips them live/offline at those times (status 'scheduled' between |
| `previewEnabled` | `Boolean` | no | `false` |  | Only an explicit true lets editorial roles preview unpublished records by id with ?preview=true on delivery routes. |
| `approvalSettings` | [`ContentApprovalSettings`](./ContentApprovalSettings.brief.md) | no |  |  | The editorial approval-workflow capability. |

## Constraints

No rule beyond the property types is attributed to this pattern.
