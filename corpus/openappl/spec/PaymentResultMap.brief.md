# PaymentResultMap (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [PaymentResultMap.md](./PaymentResultMap.md) · Ontology: [PaymentResultMap in Part 1](../ontology/PaymentResultMap.md)

Defines how normalized payment outcomes (started, success, failed, canceled) map to internal order status values using MScript expressions.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `paymentResultStarted` | [`MScript`](./MScript.brief.md) | yes |  |  | Declarative MScript expression describing the intended mapping from the normalized provider-neutral 'started' payment outcome to an internal order status. |
| `paymentResultCanceled` | [`MScript`](./MScript.brief.md) | yes |  |  | Declarative MScript expression describing the intended mapping from the normalized provider-neutral 'canceled' payment outcome to an internal order status. |
| `paymentResultFailed` | [`MScript`](./MScript.brief.md) | yes |  |  | Declarative MScript expression describing the intended mapping from the normalized provider-neutral 'failed' payment outcome to an internal order status. |
| `paymentResultSuccess` | [`MScript`](./MScript.brief.md) | yes |  |  | Declarative MScript expression describing the intended mapping from the normalized provider-neutral 'success' payment outcome to an internal order status. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
