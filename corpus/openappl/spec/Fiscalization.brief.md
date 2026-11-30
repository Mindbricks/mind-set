# Fiscalization (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [Fiscalization.md](./Fiscalization.md) · Ontology: [Fiscalization in Part 1](../ontology/Fiscalization.md)

Regulatory fiscalization activation for a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectIsFiscalized` | `Boolean` | yes |  |  | Enables fiscalization logic for this object. |
| `configuration` | [`FiscalizationConfig`](./FiscalizationConfig.brief.md) | no |  |  | The FiscalizationConfig describing how this object maps onto the fiscal pipeline (provider binding, jurisdiction, party bindings, document typing, submit |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
