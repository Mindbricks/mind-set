# Service (brief)

**Level:** `service` · **Family:** [Service](../ontology/families.md#service)

Full page: [Service.md](./Service.md) · Ontology: [Service in Part 1](../ontology/Service.md)

Defines the overall structure and configuration for a microservice within the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceSettings` | [`ServiceSettings`](./ServiceSettings.brief.md) | yes |  |  | The general configuration for the service, including its basic metadata and authentication rules. |
| `shoppingCartConfig` | [`ShoppingCartConfig`](./ShoppingCartConfig.brief.md) | no |  |  | Shopping cart configuration chapter. |
| `dataObjects` | [`DataObject`](./DataObject.brief.md)[] | no |  |  | An array of data object definitions representing the internal data schema of the service. |
| `businessLogic` | [`BusinessApi`](./BusinessApi.brief.md)[] | no |  |  | BusinessApi enables the creation of sophisticated backend operations through declarative configuration. |
| `library` | [`ServiceLibrary`](./ServiceLibrary.brief.md) | no |  |  | The service's function library where custom business logic is written. |
| `edgeControllers` | [`EdgeController`](./EdgeController.brief.md)[] | no |  |  | A set of custom controller endpoints defined at the edge of the service, each connected to a function from the service library. |
| `aiAgents` | [`AIAgent`](./AIAgent.brief.md)[] | no |  |  | An array of AI Agent definitions for this service. |
| `realtimeHubs` | [`RealtimeHub`](./RealtimeHub.brief.md)[] | no |  |  | An array of RealtimeHub definitions for this service. |
| `videoRooms` | [`VideoRoom`](./VideoRoom.brief.md)[] | no |  |  | An array of VideoRoom definitions for this service (docs/ADR-video-conference-pattern-family.md). |
| `contentModels` | [`ContentModel`](./ContentModel.brief.md)[] | no |  |  | ContentModel declarations generate content storage, publishing transitions and headless delivery for this service. |
| `eventSubscriptions` | [`EventSubscription`](./EventSubscription.brief.md)[] | no |  |  | An array of EventSubscription definitions for this service. |
| `dbBuckets` | [`DbBucket`](./DbBucket.brief.md)[] | no |  |  | Database-backed file storage buckets. |
| `remoteBuckets` | [`RemoteBucket`](./RemoteBucket.brief.md)[] | no |  |  | Remote (cloud) file storage buckets backed by S3, GCS, Azure Blob, or S3-compatible providers (R2, or any S3-compatible endpoint via the s3Compatible provider |
| `nativeBuckets` | [`NativeBucket`](./NativeBucket.brief.md)[] | no |  |  | Self-hosted file storage buckets backed by a platform-PROVISIONED SeaweedFS (S3-API-compatible) object store (docs/ADR-native-bucket-pattern.md |
| `computeJobs` | [`ComputeJob`](./ComputeJob.brief.md)[] | no |  |  | Compute workloads hosted by this service (docs/ADR-calculation-layer.md §2/§3). |
| `eventStreams` | [`EventStream`](./EventStream.brief.md)[] | no |  |  | High-throughput ingest→hot/cold/analytics pipelines hosted by this service. |
| `jobStreams` | [`JobStream`](./JobStream.brief.md)[] | no |  |  | Async job-orchestration streams hosted by this service (docs/ADR-async-job-orchestration-patterns.md). |
| `waitingRooms` | [`WaitingRoom`](./WaitingRoom.brief.md)[] | no |  |  | Pull-mode admission-control queues hosted by this service (docs/ADR-async-job-orchestration-patterns.md, the WaitingRoom section). |
| `loadShield` | [`LoadShield`](./LoadShield.brief.md) | no |  |  | The service's single in-process priority load shedder (docs/ADR-loadshield-priority-load-shedding.md) — an optional SINGULAR chapter (at most one per service |
| `seedData` | [`SeedData`](./SeedData.brief.md)[] | no |  |  | Declarative seed-data records upserted into the service's DataObjects at startup (after migrations). |
| `oauthFlows` | [`OAuthFlow`](./OAuthFlow.brief.md)[] | no |  |  | Declarative OAuth redirect flows hosted by this service. |
| `graphLayer` | [`GraphServiceLayer`](./GraphServiceLayer.brief.md) | no |  |  | The service's graph-database surface (docs/ADR-graph-database-layer.md §4c/§8/§9) — a single namespaced block so the graph collections don't clutter the Service |
| `serviceFiles` | [`ServiceFiles`](./ServiceFiles.brief.md) | no |  |  | Design-time static files that ride in the generated service repo (an optional singular chapter, `ServiceFiles`). |
| `cronJobs` | [`CronJob`](./CronJob.brief.md)[] | no |  |  | Scheduled jobs of this service (`CronJob[]`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `CLAMAV_TIMEOUT_OUT_OF_RANGE`, `EMPTY_SERVICE`, `FRAMEWORK_MACHINE_TWIN_NOT_AUTHORABLE`, `NAMING_CONVENTION`, `RETIRED_SERVICE_LANGUAGE`

Messages and fixes: the full page.
