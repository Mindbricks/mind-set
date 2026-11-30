# EnterpriseObject (brief)

**Level:** `section` · **Family:** [EnterpriseModel](../ontology/families.md#enterprisemodel) (domain `EnterpriseHubConfig`)

Full page: [EnterpriseObject.md](./EnterpriseObject.md) · Ontology: [EnterpriseObject in Part 1](../ontology/EnterpriseObject.md)

A reference to a business object in the platform's metadata (section) — e.g. SAP A_BusinessPartner, Salesforce Account, HubSpot contacts.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique object identifier within this model. |
| `platformObject` | `String` | yes |  |  | The object's identifier in the platform's metadata — the entity set / sObject / object type name (e.g. 'A_BusinessPartner', 'Account', 'contacts'). |
| `externalIdField` | `String` | no |  |  | The platform field that is the object's primary key / stable identity (e.g. 'BusinessPartner', 'Id'). |
| `selectedFields` | `String`[] | no |  |  | The subset of the platform object's fields this model works with (metadata field names). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
