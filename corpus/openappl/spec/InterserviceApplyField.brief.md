# InterserviceApplyField (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [InterserviceApplyField.md](./InterserviceApplyField.md) · Ontology: [InterserviceApplyField in Part 1](../ontology/InterserviceApplyField.md)

A guarded single-field update on another service's record, applied through that service's typed update API, where the field NAME is computed at runtime and whitelisted at design time.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `recordId` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript yielding the id of the record to update on the target service. |
| `field` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript that evaluates at runtime to the NAME of the single target request parameter to set; it must be one of `allowedFields`. |
| `value` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript yielding the value to apply to the chosen field. `null` is a value and is sent (it clears a nullable property, subject to the target's own checks). |
| `allowedFields` | `String`[] | no |  |  | The design-time whitelist: the names `field` may evaluate to. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
