# LedgerApiBinding (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerApiBinding.md](./LedgerApiBinding.md) · Ontology: [LedgerApiBinding in Part 1](../ontology/LedgerApiBinding.md)

Binding overrides for one generated ledger API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `emit` | `Boolean` | no | `true` |  | Whether this API is generated at all. |
| `internalCall` | `Boolean` | no |  |  | Expose the API on the service's in-process `API` namespace (fully parametric, runs asSystem) — the integration surface for lifecycle hooks and wrapper APIs. |
| `rest` | `Boolean` | no |  |  | Expose the API as a REST endpoint. |
| `routePath` | `String` | no |  |  | Custom REST path override (only meaningful when rest is true). |
| `checkRoles` | `String`[] | no |  |  | Roles required to call the REST endpoint (OR logic, same semantics as ApiAuthOptions.checkRoles). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
