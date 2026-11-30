# ContentRichTextAllowAttribute (brief)

**Level:** `subsection` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentRichTextAllowAttribute.md](./ContentRichTextAllowAttribute.md) · Ontology: [ContentRichTextAllowAttribute in Part 1](../ontology/ContentRichTextAllowAttribute.md)

One attribute a richTextAllowlist rule admits on its tag.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The attribute name: data-[a-z0-9-]+ (lowercase) or one of title, lang, dir, datetime, cite, open, start, reversed, scope, abbr, span, colspan, rowspan, width |
| `pattern` | `String` | no |  |  | Optional value pattern, a portable regular-expression subset: anchored ^...$, at most 128 characters, either one group of literal alternatives such |
| `maxLength` | `Integer` | no |  |  | Longest value kept, 1 to 512. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
