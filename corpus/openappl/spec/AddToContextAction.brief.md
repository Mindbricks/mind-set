# AddToContextAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [AddToContextAction.md](./AddToContextAction.md) · Ontology: [AddToContextAction in Part 1](../ontology/AddToContextAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Adds one or more calculated values to the runtime context (`this`) at a specific point in the Business API flow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `context` | [`ContextData`](./ContextData.brief.md)[] | no |  |  | An array of `ContextData` objects. |

## Constraints

`DUPLICATE_ASSET_NAME`, `CONTEXT_ENTRIES_REQUIRED`, `RESERVED_CONTEXT_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
