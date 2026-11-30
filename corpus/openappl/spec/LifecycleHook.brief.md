# LifecycleHook (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LifecycleHook.md](./LifecycleHook.md) · Ontology: [LifecycleHook in Part 1](../ontology/LifecycleHook.md)

A designer-authored MScript handler fired by the payment dispatcher when a normalized payment event advances the state machine.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique name of this hook within its parent config (CheckoutConfig / SubscriptionConfig / MarketplaceConfig). |
| `trigger` | `PaymentLifecycleTrigger` | yes |  | 24 values, see [PaymentLifecycleTrigger](./LifecycleHook.md#paymentlifecycletrigger) | Which lifecycle event fires this hook. |
| `description` | `Text` | no |  |  | Human-readable explanation of what this hook does. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript boolean — when present and falsy, the hook is skipped for this event. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript executed when the trigger fires. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
