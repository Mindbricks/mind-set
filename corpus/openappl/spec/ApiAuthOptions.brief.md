# ApiAuthOptions (brief)

**Level:** `section` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [ApiAuthOptions.md](./ApiAuthOptions.md) · Ontology: [ApiAuthOptions in Part 1](../ontology/ApiAuthOptions.md)

Defines core authentication and authorization settings for a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiInSaasLevel` | `Boolean` | no | `false` |  | If true, this API is a SaaS-LEVEL (cross-tenant) surface, and the CONSEQUENCE is the point: it removes tenant isolation from this api's reads. |
| `crossTenantScopeOf` | `String` | no |  |  | DECLARES that this api's cross-tenant reads are deliberate, by NAMING the read source whose tenant isolation `apiInSaasLevel` waives. |
| `M2MAllowed` | `Boolean` | no | `false` |  | If true, this API ACCEPTS machine callers: a caller presenting a VERIFIED `x-m2m-token` and no user identity passes checkValidLogin / checkBasicAuth instead |
| `requiredCallerKind` | `ApiRequiredCallerKind` | no | `"any"` | `any`, `machine`, `machineWithoutUserIdentity` | WHO may call this api, as a demand on the CALLER — the narrowing counterpart to `M2MAllowed`, which only widens. `M2MAllowed` is what the API DECLARES it |
| `loginRequired` | `Boolean` | no | `true` |  | Specifies whether the user must be authenticated to access the API. |
| `queueTokenRequired` | `String` | no |  |  | The name of a `WaitingRoom` (services.waitingRooms[].roomBasics.name or its codeName in THIS service; the stamp is the room key, codeName when set, else name) |
| `ownershipCheck` | `Boolean` | no | `false` |  | Defines whether ownership should be enforced on the main data object. |
| `parentOwnershipChecks` | [`ApiParentOwnershipCheck`](./ApiParentOwnershipCheck.brief.md)[] | no |  |  | A list of PARENT-ownership gates. |
| `absoluteRoles` | `String`[] | no |  |  | A list of role names that grant unconditional access to this API in terms of authentication and authorization. |
| `checkRoles` | `String`[] | no |  |  | A list of roles that are required to pass basic role checks for this API. |
| `foreignPermissionCheck` | [`ApiForeignPermissionCheck`](./ApiForeignPermissionCheck.brief.md) | no |  |  | Opt this API into the project's FOREIGN permission server (declared once on `authentication.foreignPermissionProvider`). |
| `permissionCheck` | [`ApiPermissionCheck`](./ApiPermissionCheck.brief.md) | no |  |  | Opt this API into the project's NATIVE permission resolver (ADR-native-permission-system §10). |
| `machineSessionRetirement` | `Boolean` | no | `false` |  | Grants this api ONE machine capability: retiring every session of the user the api itself resolved. |
| `requireApproval` | [`ApiApprovalRequirement`](./ApiApprovalRequirement.brief.md) | no | `null` |  | Step-up APPROVAL for a critical operation: the api answers its first call with 403 APPROVAL_REQUIRED and sends a one-time code to the caller's own verified |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `FOREIGN_PERMISSION_CHECK_EMPTY_PARAMS`, `MACHINE_CALLER_KIND_WITH_ROLE_GATE`, `MACHINE_CALLER_KIND_WITHOUT_M2M_ALLOWED`, `MACHINE_SESSION_RETIREMENT_OUTSIDE_AUTH`, `PERMISSION_CHECK_AND_CHECKROLES`, `PERMISSION_CHECK_SCOPE_FIELDS_SHAPE`, `PERMISSION_CHECK_UNKNOWN_PERMISSION`, `QUEUE_TOKEN_WAITINGROOM_UNKNOWN`, `UNDEFINED_GATE_ROLE`

Messages and fixes: the full page.

Example, migration and notes: the full page.
