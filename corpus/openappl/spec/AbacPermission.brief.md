# AbacPermission (brief)

**Level:** `section` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [AbacPermission.md](./AbacPermission.md) · Ontology: [AbacPermission in Part 1](../ontology/AbacPermission.md)

Configuration for Attribute-Based Access Control (ABAC), allowing fine-grained permission control using attribute-level rules on data objects.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `attributeBasedPermissionsIsActive` | `Boolean` | yes |  |  | A boolean value that enables attribute-level access control. |
| `abacDefinitions` | [`ABACDefinititon`](./ABACDefinititon.brief.md)[] | no |  |  | An object array to define ABAC (Attribute-Based Access Control) rules. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
