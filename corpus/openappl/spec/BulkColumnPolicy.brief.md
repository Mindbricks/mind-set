# BulkColumnPolicy (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [BulkColumnPolicy.md](./BulkColumnPolicy.md) · Ontology: [BulkColumnPolicy in Part 1](../ontology/BulkColumnPolicy.md)

The onExisting policy of one column when an UpsertBulkCrudAction updates a matched row.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `property` | `String` | yes |  |  | The child object property the policy applies to. |
| `onExisting` | `BulkOnExistingPolicies` | no | `"overwrite"` | `overwrite`, `fillIfEmpty`, `keep`, `skipIfEmpty`, `compute` | One of the BulkOnExistingPolicies values: overwrite, fillIfEmpty, keep or compute. |
| `value` | [`MScript`](./MScript.brief.md) | no |  |  | Required for the `compute` policy: an MScript evaluated per matched row with `existing` (the stored row) and `row` (the incoming row) in scope; its result |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
