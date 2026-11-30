# AddToResponseAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [AddToResponseAction.md](./AddToResponseAction.md) · Ontology: [AddToResponseAction in Part 1](../ontology/AddToResponseAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Adds one or more properties from the current context to the final response object after the main operation completes.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `context` | [`ContextData`](./ContextData.brief.md)[] | no |  |  | An array of `ContextData` entries. |

## Constraints

`DUPLICATE_ASSET_NAME`, `CONTEXT_ENTRIES_REQUIRED`, `LIST_DATA_ALIAS_OBJECT_SHAPE`, `RESERVED_RESPONSE_KEY`, `RESPONSE_ADDITION_SHADOWS_COLUMN`

Messages and fixes: the full page.

Example, migration and notes: the full page.
