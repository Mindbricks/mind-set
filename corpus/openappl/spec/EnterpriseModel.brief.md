# EnterpriseModel (brief)

**Level:** `chapter` · **Family:** [EnterpriseModel](../ontology/families.md#enterprisemodel) (domain `EnterpriseHubConfig`)

Full page: [EnterpriseModel.md](./EnterpriseModel.md) · Ontology: [EnterpriseModel in Part 1](../ontology/EnterpriseModel.md)

A model of one connected enterprise platform's assets (chapter).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `modelBasics` | [`EnterpriseModelBasics`](./EnterpriseModelBasics.brief.md) | yes |  |  | Core settings of the model (section): names the model and binds it to a configured integration via `integrationName` — shared by every asset in the model. |
| `enterpriseObjects` | [`EnterpriseObject`](./EnterpriseObject.brief.md)[] | no |  |  | External business objects this model exposes — each references an object in the platform's metadata (e.g. SAP A_BusinessPartner, Salesforce Account). |
| `enterpriseEvents` | [`EnterpriseEvent`](./EnterpriseEvent.brief.md)[] | no |  |  | Business events this model subscribes to — each maps a platform event source to a Kafka topic (via the AMQP→Kafka mirror for AMQP-native platforms like SAP |
| `enterpriseActions` | [`EnterpriseAction`](./EnterpriseAction.brief.md)[] | no |  |  | Invokable business functions this model exposes — each references a platform-side function (SAP BAPI / OData function import, Salesforce Apex/invocable action |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `UNIQUE_ENTERPRISE_MODEL_NAME`

Messages and fixes: the full page.
