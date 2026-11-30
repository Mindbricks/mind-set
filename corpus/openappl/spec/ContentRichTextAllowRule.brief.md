# ContentRichTextAllowRule (brief)

**Level:** `subsection` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentRichTextAllowRule.md](./ContentRichTextAllowRule.md) · Ontology: [ContentRichTextAllowRule in Part 1](../ontology/ContentRichTextAllowRule.md)

One rule of bodySettings.richTextAllowlist: a tag the richText body may keep, with the extra attributes and the exact class names it may carry.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The tag name, lowercase (e.g. 'div', 'details', 'p'). |
| `attributes` | [`ContentRichTextAllowAttribute`](./ContentRichTextAllowAttribute.brief.md)[] | no |  |  | The attributes this tag may keep in addition to the fixed set, each with an optional value pattern and length cap. |
| `classes` | `String`[] | no |  |  | The exact class names this tag may keep (e.g. ['note', 'warning']); every other class token is removed. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
