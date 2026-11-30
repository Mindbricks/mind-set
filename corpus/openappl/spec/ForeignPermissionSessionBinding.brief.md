# ForeignPermissionSessionBinding (brief)

**Level:** `section` · **Family:** [ForeignPermissionProvider](../ontology/families.md#foreignpermissionprovider) (domain `ProjectAuthentication`)

Full page: [ForeignPermissionSessionBinding.md](./ForeignPermissionSessionBinding.md) · Ontology: [ForeignPermissionSessionBinding in Part 1](../ontology/ForeignPermissionSessionBinding.md)

One session-field → request-PLACEMENT binding.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `from` | `String` | yes |  |  | The session field to read (e.g. `userId`, `email`, `accessToken`, `tenantId`). |
| `in` | `ForeignPermissionBindingIn` | no | `"body"` | `bearer`, `header`, `body`, `query` | WHERE the resolved value is PLACED on the permission request: `bearer` (sent as `Authorization: Bearer <value>` — REST header / gRPC `metadata.authorization` |
| `as` | `String` | no |  |  | The header-name / body-key / query-key the value is placed under (e.g. `userToken` for a server that wants the JWT in a `userToken` body field |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
