# IteratorAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [IteratorAction.md](./IteratorAction.md) · Ontology: [IteratorAction in Part 1](../ontology/IteratorAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

A generic streaming action whose method returns an async iterable.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sourceScript` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression that evaluates to an async iterable. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.

Example, migration and notes: the full page.
