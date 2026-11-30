# ContentChildSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentChildSettings.md](./ContentChildSettings.md) · Ontology: [ContentChildSettings in Part 1](../ontology/ContentChildSettings.md)

The owned-children capability of a content model.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `ContentChildMode` | no | `"ordered"` | `ordered`, `unordered` | 'ordered' (default) reserves an Integer order column for manual delivery ordering; use the editorial reorder operation. |
| `fields` | [`ContentField`](./ContentField.brief.md)[] | no |  |  | The child item's own structured fields, declared exactly like the model's fields (same types, same reserved-name rules). |
| `bodyFormat` | `ContentBodyFormat` | no |  | `richText`, `markdown`, `blocks` | Optional rich body of each child item (an FAQ item's answer, a landing section's copy). |
| `allowNesting` | `Boolean` | no | `false` |  | When true, items may nest under other items via the synthesized 'parentItemId' (documentation trees, multi-level menus). |
| `itemDataObjectName` | `String` | no |  |  | Override name for the synthesized child DataObject. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
