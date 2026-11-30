# ScopedRolePermissionSpec (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [ScopedRolePermissionSpec.md](./ScopedRolePermissionSpec.md) · Ontology: [ScopedRolePermissionSpec in Part 1](../ontology/ScopedRolePermissionSpec.md)

Spec shared by `scopedRolePermission` and `scopedRoleExplain` — RBAC over ReBAC.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `subjectLabel` | `String` | no |  |  | Label of the subject node matched by `$subjectId` (e.g. `User`). |
| `subjectPathEdges` | `String`[] | no |  |  | Optional group hop before the membership edge: edge types walked OUTBOUND from the subject (e.g. ['IN_TEAM']), so a membership held by a team the subject |
| `subjectPathMaxDepth` | `Integer` | no | `0` |  | Maximum hops of the `subjectPathEdges` walk (default 0 = direct membership only; at most 50). |
| `resourceLabels` | `String`[] | no |  |  | Candidate labels of the node matched by `$resourceId` (e.g. ['Project','Workspace']). |
| `scopes` | [`ScopedRoleScope`](./ScopedRoleScope.brief.md)[] | no |  |  | The scope levels a role can be held at, ORDERED MOST SPECIFIC FIRST (e.g. `project`, then `workspace`). |
| `membershipEdge` | `String` | yes |  |  | Relationship type from the subject to a scope node that carries the role (e.g. `MEMBER_OF`). |
| `roleProperty` | `String` | no | `"role"` |  | The membership edge property holding the role value (default `role`). |
| `membershipConditions` | [`ScopedRoleCondition`](./ScopedRoleCondition.brief.md)[] | no |  |  | Extra equality filters on the membership edge; all must hold (e.g. `[{ "property": "status", "equals": "active" }]`). |
| `activeProperty` | `String` | no |  |  | Soft-delete flag checked as `coalesce(x.<property>, true)` on the membership edge, the role node, the grant edge and the permission node (e.g. `isActive`) |
| `precedence` | `ScopedRolePrecedence` | no | `"nearestScope"` | `nearestScope`, `highestRank` | How one role is picked from the candidates: `nearestScope` (default: the earliest declared scope with a membership wins, then the fewest hops) or `highestRank` |
| `roleRanking` | `String`[] | no |  |  | `highestRank` only: role values, strongest first (e.g. ['owner','admin','member']). |
| `roleMatch` | `ScopedRoleMatch` | no | `"exact"` | `exact`, `caseInsensitive` | How a role value is compared with the role node key, `roleRanking` and `allowedRoles`: `exact` (default) or `caseInsensitive` (e.g. an edge carrying `Admin` |
| `grant` | [`ScopedRoleGrant`](./ScopedRoleGrant.brief.md) | yes |  |  | How the picked role becomes allow/deny (ScopedRoleGrant): `graph` joins the role to a permission node, `roleList` checks a fixed list, `membership` allows any |
| `deny` | [`ScopedRoleDeny`](./ScopedRoleDeny.brief.md) | no |  |  | Optional explicit denies (ScopedRoleDeny). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
