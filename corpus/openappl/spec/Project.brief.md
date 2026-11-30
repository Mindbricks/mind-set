# Project (brief)

**Level:** `root` · **Family:** [Project](../ontology/families.md#project)

Full page: [Project.md](./Project.md) · Ontology: [Project in Part 1](../ontology/Project.md)

Project is the root class representing the entire architecture of a software project in OpenAPPL.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `projectSettings` | [`ProjectSettings`](./ProjectSettings.brief.md) | yes |  |  | Defines the general configuration of the project. |
| `authentication` | [`ProjectAuthentication`](./ProjectAuthentication.brief.md) | yes |  |  | Configures the authentication and authorization mechanisms of the project. |
| `bffService` | [`BFFService`](./BFFService.brief.md) | yes |  |  | Defines the Back-For-Front (BFF) service that serves as a frontend aggregation layer. |
| `notificationService` | [`NotificationService`](./NotificationService.brief.md) | yes |  |  | Settings for configuring notification options at the project level so that a separte notification service can be used to send messages via email, SMS, or push |
| `agentHub` | [`AgentHubConfig`](./AgentHubConfig.brief.md) | no |  |  | Centralized AI agent management hub. |
| `enterpriseHub` | [`EnterpriseHubConfig`](./EnterpriseHubConfig.brief.md) | no |  |  | Project-level enterprise-integration asset hub. |
| `services` | [`Service`](./Service.brief.md)[] | no |  |  | Defines the individual microservices within the project. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `DUPLICATE_VALUE`, `INVALID_TYPE`, `NOTIFICATION_PROVIDER_NOT_DECLARED`, `PROJECT_CODENAME_LEGACY_POSITION`

Messages and fixes: the full page.
