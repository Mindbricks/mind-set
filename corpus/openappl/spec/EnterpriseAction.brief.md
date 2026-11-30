# EnterpriseAction (brief)

**Level:** `section` · **Family:** [EnterpriseModel](../ontology/families.md#enterprisemodel) (domain `EnterpriseHubConfig`)

Full page: [EnterpriseAction.md](./EnterpriseAction.md) · Ontology: [EnterpriseAction in Part 1](../ontology/EnterpriseAction.md)

An invokable platform-side business function (section) — a SAP BAPI / OData function import / action, a Salesforce Apex REST or invocable action, a Dataverse bound/unbound action, etc. A BusinessApi's ExternalBusinessAction (later slice) invokes it through the mcpbff bridge, mapping request params in and the platform result out.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique action identifier within this model. |
| `functionName` | `String` | yes |  |  | The platform-side function identifier — the BAPI / OData function-import / bound-action / Apex-method name to invoke (e.g. 'BAPI_SALESORDER_CREATEFROMDAT2' |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
