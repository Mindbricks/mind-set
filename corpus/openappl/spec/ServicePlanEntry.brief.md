# ServicePlanEntry (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ServicePlanEntry.md](./ServicePlanEntry.md) · Ontology: [ServicePlanEntry in Part 1](../ontology/ServicePlanEntry.md)

One service the project INTENDS to create, as named by the microservice-definition plan.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceName` | `String` | yes |  |  | Name of the planned service, exactly as it will be created. |
| `dataObjects` | `String`[] | no |  |  | Data objects the plan expects this service to hold. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
