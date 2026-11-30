# ScopedRoleCondition (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [ScopedRoleCondition.md](./ScopedRoleCondition.md) · Ontology: [ScopedRoleCondition in Part 1](../ontology/ScopedRoleCondition.md)

An equality filter on the membership edge of a ScopedRolePermissionSpec (e.g. `status` equals `active`).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `property` | `String` | yes |  |  | The membership edge property compared (e.g. `status`). |
| `equals` | `Any` | yes |  |  | The literal the property must equal (e.g. `active`, `true`, `1`): a boolean, a number, or a string of letters, digits, spaces and `_ . : @ -`. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
