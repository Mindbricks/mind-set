# ObjectAuthorization (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [ObjectAuthorization.md](./ObjectAuthorization.md) · Ontology: [ObjectAuthorization in Part 1](../ontology/ObjectAuthorization.md)

Defines access control scope for this data object, including tenant scoping and public accessibility.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataObjectAccess` | `DataObjectAccess` | no | `"accessPrivate"` | `accessPrivate`, `accessProtected`, `accessPublic` | Specifies the default access level for this DataObject and its related get/list APIs. |
| `objectDataIsInTenantLevel` | `Boolean` | no | `false` |  | Determines whether this object is scoped per tenant in a multi-tenant architecture. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
