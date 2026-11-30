# ApiForeignPermissionCheck (brief)

**Level:** `subsection` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [ApiForeignPermissionCheck.md](./ApiForeignPermissionCheck.md) · Ontology: [ApiForeignPermissionCheck in Part 1](../ontology/ApiForeignPermissionCheck.md)

Per-BusinessApi foreign-permission question. `params` is a FREE MScript map (arbitrary keys; each value MScript evaluated against the api context `this`) sent to the project's `foreignPermissionProvider`. `denyMessage` is an optional manual 403 message overriding the provider's `messageFrom`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `params` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | The free MScript map sent to the permission server. |
| `denyMessage` | `String` | no |  |  | Optional manual user-facing 403 message. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
