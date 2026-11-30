# CreateObjectAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CreateObjectAction.md](./CreateObjectAction.md) · Ontology: [CreateObjectAction in Part 1](../ontology/CreateObjectAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Constructs an in-memory JavaScript object from key-value pairs and writes it to the context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `payload` | [`ObjectData`](./ObjectData.brief.md)[] | no |  |  | An array of key-value pairs (as `ObjectData`) representing the base fields of the constructed object. |
| `mergeObject` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript expression that returns an object. |

## Constraints

`DUPLICATE_ASSET_NAME`, `CREATE_OBJECT_PAYLOAD_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
