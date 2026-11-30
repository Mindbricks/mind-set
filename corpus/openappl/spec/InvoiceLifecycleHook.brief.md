# InvoiceLifecycleHook (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [InvoiceLifecycleHook.md](./InvoiceLifecycleHook.md) · Ontology: [InvoiceLifecycleHook in Part 1](../ontology/InvoiceLifecycleHook.md)

A designer-authored MScript handler fired by the invoice dispatcher when the invoice state machine advances.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique name of this hook within its parent InvoicingConfig. |
| `trigger` | `InvoiceLifecycleTrigger` | yes |  | `afterInvoiceFinalized`, `afterInvoicePaid`, `afterInvoicePartiallyPaid`, `afterInvoiceVoided`, `afterInvoiceUncollectible`, `afterCreditNoteIssued`, `afterPaymentApplied` | Which invoice lifecycle event fires this hook. |
| `description` | `Text` | no |  |  | Human-readable explanation of what this hook does. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript boolean - when present and falsy, the hook is skipped for this event. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript body executed when the trigger fires. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
