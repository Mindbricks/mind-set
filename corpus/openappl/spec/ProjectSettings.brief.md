# ProjectSettings (brief)

**Level:** `chapter` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ProjectSettings.md](./ProjectSettings.md) · Ontology: [ProjectSettings in Part 1](../ontology/ProjectSettings.md)

Defines the core configuration of your OpenAPPL project, including metadata, environment preferences, and infrastructure settings.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basicSettings` | [`BasicProjectSettings`](./BasicProjectSettings.brief.md) | yes |  |  | Defines the essential metadata for the project, including its name, full title, description, icon, and environment variables. |
| `aiProvidersSettings` | [`AiProvidersSettings`](./AiProvidersSettings.brief.md) | no |  |  | Settings for AI providers (LLMs + image / audio / video generators) used by AI agents (`agentHub.aiAgents`), `AiCallAction` business-API actions, and the mcpbff |
| `bucketProvidersSettings` | [`BucketProvidersSettings`](./BucketProvidersSettings.brief.md) | no |  |  | Settings for EXTERNAL cloud-storage bucket providers (S3, GCS, Azure Blob, R2, or any S3-compatible endpoint) used by RemoteBucket data. |
| `computeSettings` | [`ComputeSettings`](./ComputeSettings.brief.md) | no |  |  | Project-level compute-layer settings (see docs/ADR-calculation-layer.md §10). |
| `graphProvidersSettings` | [`GraphProvidersSettings`](./GraphProvidersSettings.brief.md) | no |  |  | Settings for graph-database providers (Neo4j first; the surface is provider-agnostic — see docs/ADR-graph-database-layer.md §1/§11). |
| `bigLoadProvidersSettings` | [`BigLoadProvidersSettings`](./BigLoadProvidersSettings.brief.md) | no |  |  | Settings for big-load datastore providers used by the big-load pattern family — the hot/cold/analytics stores behind an `EventStream`. |
| `elasticLogsSettings` | [`ElasticLogsSettings`](./ElasticLogsSettings.brief.md) | no |  |  | Registry of ElasticLog declarations (docs/ADR-elastic-log-pattern.md). |
| `notificationProvidersSettings` | [`NotificationProvidersSettings`](./NotificationProvidersSettings.brief.md) | no |  |  | Settings for notification providers (email, SMS, push, Telegram, WhatsApp). |
| `paymentProvidersSettings` | [`PaymentProvidersSettings`](./PaymentProvidersSettings.brief.md) | no |  |  | Container for payment provider configurations — PSPs (Stripe, PayPal, iyzico, Adyen, Mangopay), merchant-of-record providers (Paddle, Lemon Squeezy), and custom |
| `invoiceProvidersSettings` | [`InvoiceProvidersSettings`](./InvoiceProvidersSettings.brief.md) | no |  |  | Settings for invoice providers — the backends that issue, number, finalize and collect invoices for invoicing-enabled data objects. |
| `fiscalProvidersSettings` | [`FiscalProvidersSettings`](./FiscalProvidersSettings.brief.md) | no |  |  | Settings for fiscal providers — the integrators that submit documents into a government's fiscal infrastructure (e-invoice, e-archive, real-time reporting) |
| `decisionProvidersSettings` | [`DecisionProvidersSettings`](./DecisionProvidersSettings.brief.md) | no |  |  | Settings for calibrated decision providers — System One models that answer TYPED questions about a piece of state with a calibrated probability instead |
| `socialLoginProvidersSettings` | [`SocialLoginProvidersSettings`](./SocialLoginProvidersSettings.brief.md) | no |  |  | Settings for social login providers: the OAuth client each brand (google, apple, facebook, microsoft, linkedin, github, gitlab) signs users in with, one entry |
| `chatProvidersSettings` | [`ChatProvidersSettings`](./ChatProvidersSettings.brief.md) | no |  |  | RETIRED (patterns 1.60.0). |
| `mcpbffSettings` | [`McpbffSettings`](./McpbffSettings.brief.md) | no |  |  | Settings of the mcpbff system service. `chatSurfaces[]` exposes the mcpbff NATIVE full-API assistant (a user chats every project API as themselves) over |
| `amqpProvidersSettings` | [`AmqpProvidersSettings`](./AmqpProvidersSettings.brief.md) | no |  |  | Settings for external AMQP brokers the project mirrors Kafka topics with (external AMQP broker integration). |
| `enterpriseIntegrationsSettings` | [`EnterpriseIntegrationsSettings`](./EnterpriseIntegrationsSettings.brief.md) | no |  |  | Settings for enterprise-platform integrations (Salesforce, SAP S/4HANA + ECC, Microsoft Dynamics 365, HubSpot; NetSuite, ServiceNow, Workday and Zoho |
| `videoProvidersSettings` | [`VideoProvidersSettings`](./VideoProvidersSettings.brief.md) | no |  |  | Settings for video-conference / live-broadcast providers used by the service `videoRooms[]` chapter (docs/ADR-video-conference-pattern-family.md). |
| `mailAccountsSettings` | [`MailAccountsSettings`](./MailAccountsSettings.brief.md) | no |  |  | Settings for project-level mail accounts — real mailboxes the project can listen to, check, read, and send from (docs/ADR-mail-account-family.md). |
| `clamAvSettings` | [`ClamAvSettings`](./ClamAvSettings.brief.md) | no |  |  | Settings for the ClamAV virus scanner that checks bucket uploads when bucket.virusScan is true. |
| `corsSettings` | [`CorsSettings`](./CorsSettings.brief.md) | no |  |  | Defines CORS settings for service accesses. |
| `pipelineTemplates` | [`PipelineTemplate`](./PipelineTemplate.brief.md)[] | no |  |  | EJS templates rendered as files at every generated Node.js service root for custom CI/CD deployment. |
| `servicePlan` | [`ServicePlanEntry`](./ServicePlanEntry.brief.md)[] | no |  |  | The microservice-definition plan carried into the blueprint FOR REFERENCE: the services the project intends to create. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
