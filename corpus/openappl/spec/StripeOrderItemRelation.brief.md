# StripeOrderItemRelation (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [StripeOrderItemRelation.md](./StripeOrderItemRelation.md) · Ontology: [StripeOrderItemRelation in Part 1](../ontology/StripeOrderItemRelation.md)

Declares the local join between an order and its order items: item[orderItemLocalKey] matches order[orderForeignKey].

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasOrderItemRelation` | `Boolean` | yes |  |  | Declared order-item relation switch, default false. |
| `orderItemObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | no |  |  | Order item data object name. |
| `orderForeignKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the current order object that provides the value used to match order items. |
| `orderItemLocalKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the order item object that stores the relation value to the order. |
| `quantityProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the order item object that stores item quantity for perOrderItemQuantity operations. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
