# ContextData (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ContextData.md](./ContextData.md) · Ontology: [ContextData in Part 1](../ontology/ContextData.md)

ContextData is a container object to represent any key-value pair to write or read to/from context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `contextName` | `String` | yes |  |  | The name of the variable to store in the context (e.g., `totalCost`, `userQuota`). |
| `contextValue` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression used to compute the value for this property. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
