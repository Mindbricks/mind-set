# PaymentAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [PaymentAction.md](./PaymentAction.md) · Ontology: [PaymentAction in Part 1](../ontology/PaymentAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Calls the proper native payment provider functions according to the current stage of payment lifecycle.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.paymentProvidersSettings.paymentProviders[].name. |
| `stage` | `PaymentStage` | no | `"start"` | 10 values, see [PaymentStage](./PaymentAction.md#paymentstage) | The type of the stage call that the action will make. |
| `buyerAbsent` | `Boolean` | no | `false` |  | Declares that this action charges while the BUYER IS NOT IN SESSION: a scheduled or merchant-triggered charge made on the buyer's behalf (a renewal |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `PAYMENT_AMOUNT_PROPERTY_MISSING`

Messages and fixes: the full page.

Example, migration and notes: the full page.
