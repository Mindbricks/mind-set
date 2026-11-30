# JobStreamAccess (brief)

**Level:** `section` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStreamAccess.md](./JobStreamAccess.md) · Ontology: [JobStreamAccess in Part 1](../ontology/JobStreamAccess.md)

The authorization config of a JobStream (section).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enqueueAccess` | `String` | no | `"inherit"` |  | Who may enqueue a job on this stream. `inherit` (default) applies the target BusinessApi's own `authOptions` in full — `loginRequired`, `M2MAllowed` |
| `observerRoles` | `String`[] | no |  |  | Roles that may observe or snapshot ANY job on this stream, not only their own. |
| `observerPermission` | `String` | no |  |  | A PBAC permission granting the same stream-wide observation right as `observerRoles`, resolved through the project's permission manager so a narrower role can |
| `grandfatherLegacyJobs` | `Boolean` | no | `false` |  | Serve job rows written BEFORE the owner binding existed (their owner column is NULL). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
