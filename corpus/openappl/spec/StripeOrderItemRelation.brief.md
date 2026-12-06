# StripeOrderItemRelation (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [StripeOrderItemRelation.md](./StripeOrderItemRelation.md) · Ontology: [StripeOrderItemRelation in Part 1](../ontology/StripeOrderItemRelation.md)

Declares the local join between an order and its order items: item[orderItemLocalKey] matches order[orderForeignKey].

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasOrderItemRelation` | `Boolean` | yes |  |  | Turns the order-item relation on, default false. |
| `orderItemObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | no |  |  | Order item data object name, a local data object of the same service. |
| `orderForeignKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the order object whose value the order items point at. |
| `orderItemLocalKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the order item object that stores the order's orderForeignKey value. |
| `quantityProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property of the order item object that stores the item quantity. |
| `productIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional relation property of the order item object that names the product a line bought (Node.js; recommendation slice R3). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
