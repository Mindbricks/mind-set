# ContentApprovalSettings (brief)

**Level:** `subsection` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentApprovalSettings.md](./ContentApprovalSettings.md) · Ontology: [ContentApprovalSettings in Part 1](../ontology/ContentApprovalSettings.md)

Editorial approval workflow of a content model (publishingSettings.approvalSettings).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for the approval workflow. |
| `reviewRoles` | `String`[] | no |  |  | Role names that participate in review: they gain editorial READ access to unpublished records (?preview=true and the editorial delivery surfaces) so they can |
| `approveRoles` | `String`[] | no |  |  | Role names allowed to run the approve / rejectToDraft transitions. |
| `requireApprovalToPublish` | `Boolean` | no | `false` |  | When true, the publish transition is REJECTED unless the record is 'approved' (or 'scheduled' — approval was checked when it was scheduled): content must walk |
| `editsResetApproval` | `Boolean` | no | `false` |  | When true, a CRUD update that changes the CONTENT of an 'approved' record — a declared field, the body, or the seo object; not editorial metadata — drops it |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
