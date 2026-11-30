# ContentBodySettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentBodySettings.md](./ContentBodySettings.md) · Ontology: [ContentBodySettings in Part 1](../ontology/ContentBodySettings.md)

The rich-content body of a content model (or of its child items via childSettings.bodyFormat).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `format` | `ContentBodyFormat` | no | `"richText"` | `richText`, `markdown`, `blocks` | The body format. 'richText' = HTML (default — WYSIWYG editing), sanitized server-side on every write (create, update, bulk, restoreVersion, CRUD actions) |
| `localized` | `Boolean` | no | `true` |  | When true AND localizationSettings is enabled, the body differs per locale variant. |
| `allowedBlocks` | `String`[] | no |  |  | For the blocks format only: the block type names editors may offer (e.g. ['paragraph', 'heading', 'image', 'quote', 'cta']). |
| `richTextAllowlist` | [`ContentRichTextAllowRule`](./ContentRichTextAllowRule.brief.md)[] | no |  |  | For the richText format only: rules that EXTEND the fixed sanitizer allowlist for the record body (child item bodies and richText fields keep the fixed set). |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
