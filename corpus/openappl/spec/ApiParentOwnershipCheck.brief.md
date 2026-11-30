# ApiParentOwnershipCheck (brief)

**Level:** `subsection` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [ApiParentOwnershipCheck.md](./ApiParentOwnershipCheck.md) · Ontology: [ApiParentOwnershipCheck in Part 1](../ontology/ApiParentOwnershipCheck.md)

One PARENT-ownership gate for a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `parentIdField` | `String` | yes |  |  | The request field (body param or url segment) holding the id of the parent row to authorize against. |
| `parentObject` | `String` | yes |  |  | The parent DataObject name (a data object in THIS service) whose row is fetched by id to check ownership. |
| `ownerField` | `String` | yes |  |  | The session-bound owner property ON `parentObject` (a property flagged sessionSettings.isOwnerField=true) compared against the caller's session userId. 403 when |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
