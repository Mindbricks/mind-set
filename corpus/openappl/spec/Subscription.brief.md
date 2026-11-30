# Subscription (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [Subscription.md](./Subscription.md) · Ontology: [Subscription in Part 1](../ontology/Subscription.md)

Provider-neutral subscription activation for a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectIsSubscriptionObject` | `Boolean` | yes |  |  | Enables subscription logic for this object. |
| `configuration` | [`SubscriptionConfig`](./SubscriptionConfig.brief.md) | no |  |  | The SubscriptionConfig binding plan/customer/lifecycle properties to the provider. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
