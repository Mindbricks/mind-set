# ApiPermissionCheck (brief)

**Level:** `subsection` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [ApiPermissionCheck.md](./ApiPermissionCheck.md) · Ontology: [ApiPermissionCheck in Part 1](../ontology/ApiPermissionCheck.md)

Per-BusinessApi NATIVE permission gate (ADR-native-permission-system §9.5). `permission` is a declared `PermissionGroup` permission name the caller must hold for this API; the runtime resolver decides it through the layered model (object/user override → object-role → multi-scope membership → global role → ownership). `scopeFields` is an OPTIONAL multi-scope channel: the request/instance FK fields whose ids form the `scopeMap` the resolver checks object-roles (L3) + memberships (L4) on.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `permission` | `String` | yes |  |  | The permission name the caller must hold. |
| `scopeFields` | `Any` | no | `null` |  | OPTIONAL multi-scope channel (ADR-native-permission-system §5.0/§9.5). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
