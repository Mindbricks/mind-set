# ContentVersioningSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentVersioningSettings.md](./ContentVersioningSettings.md) · Ontology: [ContentVersioningSettings in Part 1](../ontology/ContentVersioningSettings.md)

The revision-history capability of a content model.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for versioning. |
| `captureOn` | `ContentVersionCapture` | no | `"publish"` | `publish`, `everyUpdate` | 'publish' (default) = snapshot on every publish transition (the editorially meaningful history). 'everyUpdate' = snapshot on every save (full audit trail, more |
| `maxVersions` | `Integer` | no |  |  | Keep at most this many snapshots per record (oldest pruned). |
| `versionDataObjectName` | `String` | no |  |  | Override name for the synthesized version DataObject. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
