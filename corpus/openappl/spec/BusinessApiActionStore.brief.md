# BusinessApiActionStore (brief)

**Level:** `chapter` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [BusinessApiActionStore.md](./BusinessApiActionStore.md) · Ontology: [BusinessApiActionStore in Part 1](../ontology/BusinessApiActionStore.md)

Represents the centralized registry of all executable logic units (actions) that can be used inside a Business API's workflow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fetchObjectActions` | [`FetchObjectAction`](./FetchObjectAction.brief.md)[] | no |  |  | Actions that fetch a related or foreign object instance from another data object, based on a matching key or query. |
| `fetchStatsActions` | [`FetchStatsAction`](./FetchStatsAction.brief.md)[] | no |  |  | Actions that perform aggregate computations (count, sum, min, max) across a data object, often for contextual summaries or conditional logic. |
| `fetchParentActions` | [`FetchParentAction`](./FetchParentAction.brief.md)[] | no |  |  | Actions that retrieve parent object data of the current context, typically for display enrichment or validation. |
| `searchObjectActions` | [`SearchObjectAction`](./SearchObjectAction.brief.md)[] | no |  |  | Actions that searches the main object or a related object in elastic search index with a keyword and returns an id array |
| `fetchFromElasticActions` | [`FetchFromElasticAction`](./FetchFromElasticAction.brief.md)[] | no |  |  | Actions that make a fetch from elastic using a raw elastic query, the result is returned as a normalized `{ items: [], aggregations: {} }` object. |
| `writeToElasticLogActions` | [`WriteToElasticLogAction`](./WriteToElasticLogAction.brief.md)[] | no |  |  | WriteToElasticLogAction actions — append an object to a declared ElasticLog (projectSettings.elasticLogsSettings.elasticLogs[]) by name, written directly to ES. |
| `fetchFromElasticLogActions` | [`FetchFromElasticLogAction`](./FetchFromElasticLogAction.brief.md)[] | no |  |  | FetchFromElasticLogAction actions — query a declared ElasticLog by name with a raw Elasticsearch search body, read directly from ES. |
| `graphQueryActions` | [`GraphQueryAction`](./GraphQueryAction.brief.md)[] | no |  |  | GraphQueryAction actions — run a parameterized graph traversal (a declared service.graphLayer.queries[] by name, or inline Cypher) against the service's Bolt |
| `collateListsActions` | [`CollateListsAction`](./CollateListsAction.brief.md)[] | no |  |  | Actions that collate objects of a source array to a target array's objects using key matching like collating an address list with a user list. |
| `functionCallActions` | [`FunctionCallAction`](./FunctionCallAction.brief.md)[] | no |  |  | Actions that invoke a custom or reusable library function written in MScript. |
| `arrowFunctionActions` | [`ArrowFunctionAction`](./ArrowFunctionAction.brief.md)[] | no |  |  | Actions that defines an arrow function to be called with its context name in other MScripted areas. |
| `listMapActions` | [`ListMapAction`](./ListMapAction.brief.md)[] | no |  |  | Actions that defines a list map, to create a new list out of a current list by mapping its items. |
| `interserviceCallActions` | [`InterserviceCallAction`](./InterserviceCallAction.brief.md)[] | no |  |  | Actions that perform a call to another Business API defined in a different microservice. |
| `interProjectCallActions` | [`InterProjectCallAction`](./InterProjectCallAction.brief.md)[] | no |  |  | Actions that call a Business API published by a LINKED SIBLING PROJECT (same organization, linked via addSiblingProject). |
| `createCrudActions` | [`CreateCrudAction`](./CreateCrudAction.brief.md)[] | no |  |  | Actions that create related records in other data objects during or after the main operation. |
| `createBulkCrudActions` | [`CreateBulkCrudAction`](./CreateBulkCrudAction.brief.md)[] | no |  |  | Actions that create multiple related child or linked objects in bulk. |
| `upsertBulkCrudActions` | [`UpsertBulkCrudAction`](./UpsertBulkCrudAction.brief.md)[] | no |  |  | Actions that write an array of rows into a data object with insert-or-update semantics: each row is matched to an existing row by the matchBy key and inserted |
| `deleteCrudActions` | [`DeleteCrudAction`](./DeleteCrudAction.brief.md)[] | no |  |  | Actions that delete related child or linked objects. |
| `updateCrudActions` | [`UpdateCrudAction`](./UpdateCrudAction.brief.md)[] | no |  |  | Actions that update properties of related objects using a conditional query. |
| `apiCallActions` | [`ApiCallAction`](./ApiCallAction.brief.md)[] | no |  |  | Actions that make external or internal HTTP API requests. |
| `grpcCallActions` | [`GrpcCallAction`](./GrpcCallAction.brief.md)[] | no |  |  | Actions that call a FOREIGN (non-OpenAPPL) gRPC server declared in this service's `serviceSettings.grpcClients[]` (docs/ADR-grpc-interservice-and-grpccall.md |
| `aiCallActions` | [`AiCallAction`](./AiCallAction.brief.md)[] | no |  |  | Actions that call an LLM (e.g., OpenAI or Anthropic) with structured prompts and fetch textual or JSON responses. |
| `decisionActions` | [`DecisionAction`](./DecisionAction.brief.md)[] | no |  |  | Actions that ask a calibrated decision provider typed questions about a piece of state and get back typed answers with honest probabilities - classification |
| `agentCallActions` | [`AgentCallAction`](./AgentCallAction.brief.md)[] | no |  |  | Actions that invoke a configured AI Agent defined in the service's aiAgents section. |
| `membershipCheckActions` | [`MembershipCheckAction`](./MembershipCheckAction.brief.md)[] | no |  |  | Actions that validate whether a user is a member of a related object (e.g., organization, team) using configured membership rules. |
| `permissionCheckActions` | [`PermissionCheckAction`](./PermissionCheckAction.brief.md)[] | no |  |  | Actions that verify whether the current user has a global (non-object-scoped) permission before continuing workflow logic. |
| `objectPermissionActions` | [`ObjectPermissionCheckAction`](./ObjectPermissionCheckAction.brief.md)[] | no |  |  | Actions that check object-scoped permissions, validating whether a user has specific rights on an instance loaded into the context. |
| `readJwtTokenActions` | [`ReadJwtTokenAction`](./ReadJwtTokenAction.brief.md)[] | no |  |  | Actions that read a JWT encoded token from a reference and write its back to context as a validatedd and decoded payloa dobject. |
| `validationActions` | [`ValidationAction`](./ValidationAction.brief.md)[] | no |  |  | Custom validation logic actions that run MScript boolean checks and optionally block further execution based on result. |
| `addToContextActions` | [`AddToContextAction`](./AddToContextAction.brief.md)[] | no |  |  | Actions that write computed or fixed values to the runtime context (`this`) for later use in logic, conditions, or response shaping. |
| `addToResponseActions` | [`AddToResponseAction`](./AddToResponseAction.brief.md)[] | no |  |  | Actions that explicitly add computed values or context properties to the final API response payload. |
| `removeFromResponseActions` | [`RemoveFromResponseAction`](./RemoveFromResponseAction.brief.md)[] | no |  |  | Actions that remove properties from the API response before it is sent to the client. |
| `renderDataActions` | [`RenderDataAction`](./RenderDataAction.brief.md)[] | no |  |  | Actions that apply a template (e.g., EJS/Markdown) to context data to generate rendered output. |
| `dataToFileActions` | [`DataToFileAction`](./DataToFileAction.brief.md)[] | no |  |  | Actions that serialize a context object into a downloadable file format (e.g., CSV, JSON, TXT). |
| `fileToDataActions` | [`FileToDataAction`](./FileToDataAction.brief.md)[] | no |  |  | Actions that parse an uploaded or stored tabular file (csv, tsv, xlsx, json, ndjson) into an array of row objects keyed by data-model property names, coercing |
| `renderPdfActions` | [`RenderPdfAction`](./RenderPdfAction.brief.md)[] | no |  |  | Actions that render a PDF from a PdfTemplate (or pre-rendered HTML) and store the resulting buffer in the context for use by later actions — typically attached |
| `redirectActions` | [`RedirectAction`](./RedirectAction.brief.md)[] | no |  |  | Actions that redirect the API response to another URL or internal API path. |
| `createJWTTokenActions` | [`CreateJWTTokenAction`](./CreateJWTTokenAction.brief.md)[] | no |  |  | Actions that create JWT tokens with a payload and store them in context or response. |
| `signDataWithProjectKeyActions` | [`SignDataWithProjectKeyAction`](./SignDataWithProjectKeyAction.brief.md)[] | no |  |  | Actions that sign arbitrary data with the project's Ed25519 key and return a verifiable envelope (`{ sig, kid, jwks_url }`). |
| `createObjectActions` | [`CreateObjectAction`](./CreateObjectAction.brief.md)[] | no |  |  | Actions that create javascript objects in the context. |
| `publishEventActions` | [`PublishEventAction`](./PublishEventAction.brief.md)[] | no |  |  | Actions that emit custom domain events to a message bus or pub/sub system. |
| `readFromRedisActions` | [`ReadFromRedisAction`](./ReadFromRedisAction.brief.md)[] | no |  |  | Actions that read a Redis key directly and store its value into the context. |
| `writeToRedisActions` | [`WriteToRedisAction`](./WriteToRedisAction.brief.md)[] | no |  |  | Actions that write a value to Redis under a computed key, either for session continuity or caching. |
| `sendMailActions` | [`SendMailAction`](./SendMailAction.brief.md)[] | no |  |  | Actions that send an email using a configured provider — or on behalf of a project MailAccount (with reply threading) via the mcpbff mail bridge — with dynamic |
| `checkMailboxActions` | [`CheckMailboxAction`](./CheckMailboxAction.brief.md)[] | no |  |  | Actions that pull filtered message summaries (envelope metadata, no bodies) from a project MailAccount's mailbox on demand, via the mcpbff mail bridge. |
| `readMailActions` | [`ReadMailAction`](./ReadMailAction.brief.md)[] | no |  |  | Actions that fetch one full message — bodies plus attachment content — from a project MailAccount's mailbox by RFC 5322 messageId, via the mcpbff mail bridge. |
| `sendSmsActions` | [`SendSmsAction`](./SendSmsAction.brief.md)[] | no |  |  | Actions that send an SMS message to a target phone number with a given body and sender info. |
| `sendPushNotificationActions` | [`SendPushNotificationAction`](./SendPushNotificationAction.brief.md)[] | no |  |  | Actions that send push notifications to mobile or web clients with title and content. |
| `sendWhatsAppActions` | [`SendWhatsAppAction`](./SendWhatsAppAction.brief.md)[] | no |  |  | Actions that send a WhatsApp Business message via a configured WhatsApp provider (Meta Cloud API or Twilio's WhatsApp channel). |
| `paymentActions` | [`PaymentAction`](./PaymentAction.brief.md)[] | no |  |  | Actions to start, to complete or to refresh a payment operation using the native integrated payment systems. |
| `refundActions` | [`RefundAction`](./RefundAction.brief.md)[] | no |  |  | Actions that issue a refund (full or partial) against a previously captured payment via the bound PaymentProvider. |
| `invoiceActions` | [`InvoiceAction`](./InvoiceAction.brief.md)[] | no |  |  | Actions that drive the accounts-receivable invoice lifecycle (create draft / finalize / void / apply payment) for an invoicing-enabled DataObject through |
| `fiscalizeActions` | [`FiscalizeAction`](./FiscalizeAction.brief.md)[] | no |  |  | Actions that drive the regulatory fiscalization lifecycle (submit / cancel / queryStatus) for a fiscalization-enabled DataObject through the generated |
| `payoutActions` | [`PayoutAction`](./PayoutAction.brief.md)[] | no |  |  | Actions that trigger a marketplace payout to a connected sub-merchant account via the bound PaymentProvider. |
| `subscriptionActions` | [`SubscriptionAction`](./SubscriptionAction.brief.md)[] | no |  |  | Actions that create, cancel or refresh a recurring subscription against the bound PaymentProvider. |
| `verifyWebhookActions` | [`VerifyWebhookAction`](./VerifyWebhookAction.brief.md)[] | no |  |  | Actions to verify a webhook call of a provider using the signature material held by the bound adapter. |
| `integrationActions` | [`IntegrationAction`](./IntegrationAction.brief.md)[] | no |  |  | Actions that call third-party API integrations managed in the platform integration catalog (e.g., AWS S3, Stripe, Google Maps). |
| `loopActions` | [`LoopAction`](./LoopAction.brief.md)[] | no |  |  | Actions that repeat a sequence of workflow steps for each item in a list (defined by an MScript expression). |
| `parallelActions` | [`ParallelAction`](./ParallelAction.brief.md)[] | no |  |  | Actions that execute multiple child actions in parallel without waiting for each to finish sequentially. |
| `cartValidationActions` | [`CartValidationAction`](./CartValidationAction.brief.md)[] | no |  |  | Actions that validate a shopping cart before checkout. |
| `cartCheckoutActions` | [`CartCheckoutAction`](./CartCheckoutAction.brief.md)[] | no |  |  | Actions that process shopping cart checkout. |
| `couponValidationActions` | [`CouponValidationAction`](./CouponValidationAction.brief.md)[] | no |  |  | Actions that validate coupon codes. |
| `emitSseEventActions` | [`EmitSseEventAction`](./EmitSseEventAction.brief.md)[] | no |  |  | Actions that emit custom SSE events to the client during the workflow. |
| `iteratorActions` | [`IteratorAction`](./IteratorAction.brief.md)[] | no |  |  | Generic streaming actions whose methods return async iterables. |
| `videoRoomTokenActions` | [`VideoRoomTokenAction`](./VideoRoomTokenAction.brief.md)[] | no |  |  | VideoRoomTokenAction actions — run a declared service videoRooms[] room's authorization flow and mint the provider join credential (SFU join token with media |
| `videoRoomControlActions` | [`VideoRoomControlAction`](./VideoRoomControlAction.brief.md)[] | no |  |  | VideoRoomControlAction actions — control-plane operations against a declared service videoRooms[] room via its provider's server API (create/end room |
| `contentTransitionActions` | [`ContentTransitionAction`](./ContentTransitionAction.brief.md)[] | no |  |  | ContentTransitionAction actions — drive the publishing lifecycle of a declared service contentModels[] content record (publish / unpublish / schedule / |

## Constraints

`DUPLICATE_ASSET_NAME`, `ACTION_MISSING_NAME`, `DUPLICATE_ACTION_NAME`, `LOOP_STEP_BINDING_SHADOWED`, `NESTED_LOOP_ITEM_NAME_SHADOWED`, `RESERVED_ACTION_NAME`, `RESERVED_CONTEXT_PROPERTY`, `WRITE_TO_RESPONSE_NEEDS_CONTEXT_NAME`

Messages and fixes: the full page.
