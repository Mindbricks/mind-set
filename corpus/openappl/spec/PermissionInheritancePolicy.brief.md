# PermissionInheritancePolicy (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [PermissionInheritancePolicy.md](./PermissionInheritancePolicy.md) · Ontology: [PermissionInheritancePolicy in Part 1](../ontology/PermissionInheritancePolicy.md)

Declared inheritance policy for a HierarchicalResourceGraph.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `permissionsFlowDown` | `Boolean` | no | `true` |  | When true, a permission granted on a folder grants its entire subtree (flow-down via variable-length CONTAINS). |
| `denyOverridesAllow` | `Boolean` | no | `false` |  | When true, an explicit deny beats an inherited allow (negative-path filter in the generated Cypher). |
| `documentOverrideAllowed` | `Boolean` | no | `true` |  | Declared document-level permission override switch, default true. |

## Constraints

No rule beyond the property types is attributed to this pattern.
