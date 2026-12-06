---
title: Validator codes
---

# Validator codes

Every finding of the semantic validator carries a **code**. A code page says what the finding means,
how to fix it, and when it may stay. The pages below are written by hand; a code without a page is
still a real finding: read its message, and treat it as a defect unless the message itself says the
case is deliberate.

Every code the validator can emit is tracked: a new code needs a page, or an entry in the recorded
list of codes that have none yet.

## Using a page in the warnings ledger

The warnings ledger of a delivery gives every code exactly one disposition:
fixed, or decided. A decided line **links the page of its code** and quotes the sentence of "When it
may stay" that applies, with the count it was decided at. A code without a page is decided from its
message alone, and the line says "no page". A decision that contradicts the page is a defect, not a
decision.

## Codes with a page

| Code | Severity | Meaning |
|---|---|---|
| [`ABAC_DEFINITION_GATES_NOTHING`](abac-definition-gates-nothing.md) | warning | an ABAC definition lists no permission of its own, so its whereClause is never emitted |
| [`AGENT_IMAGE_BUCKET_NOT_FOUND`](agent-image-bucket-not-found.md) | error | inputSettings.imageBucket names a bucket the service that runs the agent cannot read by reference |
| [`AGENT_IMAGE_INPUT_INCOMPLETE`](agent-image-input-incomplete.md) | error | an agent sets only one of the two fields that image input by bucket reference needs |
| [`AGENT_IMAGE_INPUT_LANGUAGE_NOT_SUPPORTED`](agent-image-input-language-not-supported.md) | error | an agent declares image input by bucket reference that its generation language does not resolve |
| [`AGENT_IMAGE_KEY_FIELD_INVALID`](agent-image-key-field-invalid.md) | error | an entry of inputSettings.imageKeyFields is not a request-body field path |
| [`AGENT_IMAGE_READ_ON_BEHALF_LANGUAGE_NOT_SUPPORTED`](agent-image-read-on-behalf-language-not-supported.md) | error | an agent asks to read image references as the event author on a language whose runtime does not do that |
| [`AGENT_SELF_APPROVAL_LANGUAGE_NOT_SUPPORTED`](agent-self-approval-language-not-supported.md) | error | an agent asks its own user to confirm tools, and its target language does not enforce that yet |
| [`AGENT_SELF_APPROVAL_TOOL_ALSO_OPERATOR`](agent-self-approval-tool-also-operator.md) | error | a tool is listed both in selfApprovalTools and in approvalRequiredTools |
| [`AGENT_TURN_LIMIT_LANGUAGE_NOT_SUPPORTED`](agent-turn-limit-language-not-supported.md) | error | an agent declares a guest rate limit or a daily message limit that its generation language does not enforce |
| [`API_COOKIE_PARAMETER_CREDENTIAL`](api-cookie-parameter-credential.md) | error | a cookie-located request parameter reads the session cookie or a sign-in flow correlation cookie |
| [`BUCKET_KEY_SPACE_SHARED`](bucket-key-space-shared.md) | error | two buckets store into one physical bucket and one key prefix is empty or contains the other |
| [`BUCKET_OWNER_RELATION_NAME_RESERVED`](bucket-owner-relation-name-reserved.md) | error | a bucket owner relation uses a name reserved for uploads |
| [`CLAMAV_SCANNER_CONFLICT`](clamav-scanner-conflict.md) | error | clamAvSettings.scanner is platform while the deprecated useClamAv is true |
| [`COMPOSITE_INDEX_NULLABLE_MEMBER`](composite-index-nullable-member.md) | warning | a composite index with an upsert or reject policy includes a member that may be NULL |
| [`CONTENT_ENGAGEMENT_LANGUAGE_UNSUPPORTED`](content-engagement-language-unsupported.md) | error | the content engagement preset is set on a language that does not record read visits yet |
| [`CONTENT_ENGAGEMENT_NEEDS_SLUG_ROUTE`](content-engagement-needs-slug-route.md) | error | the content engagement preset is set on a singleton model, which has no slug route |
| [`CRUD_DELETE_ROUTE_ABSENT`](crud-delete-route-absent.md) | warning | a data object has create, update and read APIs but no way to retire a row |
| [`CUSTOM_VARIABLE_SECRET_SHAPED_PLAIN`](custom-variable-secret-shaped-plain.md) | warning | a custom variable has a secret-shaped name but says secret: false |
| [`EXPERIMENTAL_ELEMENT_IN_USE`](experimental-element-in-use.md) | warning | the blueprint uses an experimental pattern or property |
| [`FETCH_STATS_SECRET_FIELD`](fetch-stats-secret-field.md) | error | a fetch stats action groups or aggregates a hashed or secret column |
| [`GEO_VISIBILITY_FILTER_ID_NOT_OBJECTID`](geo-visibility-filter-id-not-objectid.md) | error | a geo visibilityFilter of a MongoDB object pins id to a literal that is not an ObjectId |
| [`INTERNAL_API_NOT_FOUND`](internal-api-not-found.md) | error | a script calls API.<name> but the service has no BusinessApi of that name |
| [`INTERNAL_CALL_HOOK_FIRED_AT_DEPTH_1`](internal-call-hook-fired-at-depth-1.md) | warning | a lifecycle hook calls API.<name> on a trigger that can fire at call depth 1 |
| [`JOINT_SOURCE_SERVICE_NOT_FOUND`](joint-source-service-not-found.md) | error | a join source names a service that does not exist in the project |
| [`KAFKA_CONSUMER_ENUM_LITERAL_UNDECLARED`](kafka-consumer-enum-literal-undeclared.md) | warning | a kafka consumer compares an event value with an enum literal the producer property does not declare |
| [`KAFKA_CONSUMER_KEY_NOT_PUBLISHED`](kafka-consumer-key-not-published.md) | warning | a consumer reads a key that no producer of the topic publishes |
| [`KAFKA_CONSUMER_REQUIRED_PARAM_PRODUCER_NULLABLE`](kafka-consumer-required-param-producer-nullable.md) | warning | a required consumer parameter reads a key that a producer can send as null or leave out |
| [`KAFKA_CONSUMER_REQUIRED_PARAM_UNPRODUCED`](kafka-consumer-required-param-unproduced.md) | error | a required consumer parameter reads a key that no producer of the topic carries |
| [`KAFKA_LIST_PAYLOAD_BINDS_AUTO_FILTER`](kafka-list-payload-binds-auto-filter.md) | warning | a kafka-triggered list binds keys of the event record as its auto filters |
| [`KAFKA_PAYLOAD_PATH_UNRESOLVED`](kafka-payload-path-unresolved.md) | warning | a data path read from an event does not resolve against the event shape |
| [`LEDGER_MATURITY_OVERRIDE_WITHOUT_CRON`](ledger-maturity-override-without-cron.md) | warning | the earn API accepts an availableAt override but no maturity cron is declared |
| [`LEDGER_OWNER_NAME_COLLISION`](ledger-owner-name-collision.md) | error | two ledger owners whose owner name plus ledger name spell the same generated names |
| [`LIST_PARAM_NOT_A_FILTER`](list-param-not-a-filter.md) | warning | a list request parameter named like a filterable property is not applied as a filter |
| [`LOOP_INNER_RESULT_NOT_ON_THIS`](loop-inner-result-not-on-this.md) | warning | an expression reads this.<actionName> for a loop inner action that declares no contextPropertyName |
| [`MSCRIPT_LIST_AUTO_FILTER_BARE_READ`](mscript-list-auto-filter-bare-read.md) | warning | a list expression reads an auto filter by its property name instead of this.filter_<prop> |
| [`MSCRIPT_MQUERY_UNKNOWN_COLUMN`](mscript-mquery-unknown-column.md) | error | a where clause filters on a column the data object does not have |
| [`MSCRIPT_UNDECLARED_REFERENCE`](mscript-undeclared-reference.md) | warning | a script reads this.<name> but nothing on the API declares or binds that name |
| [`ON_NO_ROWS_ABORTS_API`](on-no-rows-aborts-api.md) | warning | onNoRows throwError with the default onActionError aborts the whole API on an empty match |
| [`PAGINATION_ENABLED_RETIRED`](pagination-enabled-retired.md) | warning | the retired paginationOptions.paginationEnabled is set on a hand-written blueprint |
| [`PARAM_UNUSED`](param-unused.md) | warning | a declared request parameter is read by nothing, so the caller value is dropped |
| [`PAYMENT_LIFECYCLE_HOOK_NOT_LOWERED`](payment-lifecycle-hook-not-lowered.md) | warning | a payment lifecycle hook carries a script or condition that not every language target runs |
| [`PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`](payment-provider-option-not-allowed.md) | error | a literal providerOptions key that the payment adapter refuses before calling the provider |
| [`PUBLISH_ACTOR_TENANT_SESSION_PRECEDENCE`](publish-actor-tenant-session-precedence.md) | warning | actorTenantId on a publish action is ignored whenever the call has a session tenant |
| [`RECOMMENDATION_AVAILABLE`](recommendation-available.md) | warning | the object's interaction sources already support recommendation lists that nobody has authored yet |
| [`RECOMMENDATION_EVALUATION_NOT_EMITTED`](recommendation-evaluation-not-emitted.md) | warning | recommendationSettings.evaluationCron is set, but this service generates no evaluation job to schedule |
| [`RECOMMENDATION_LIST_POLICY_CAP_INCOMPLETE`](recommendation-list-policy-cap-incomplete.md) | error | a recommendation list's per-value cap needs both an item property and a positive count |
| [`RECOMMENDATION_LIST_POLICY_FIELD_UNKNOWN`](recommendation-list-policy-field-unknown.md) | error | a recommendation list policy names an unknown property of its item object |
| [`RECOMMENDATION_ONE_MAPPING_AWAY`](recommendation-one-mapping-away.md) | warning | a recommendation list needs one more field mapped on an interaction source before it can be used |
| [`RECOMMENDATION_RERANK_INVALID`](recommendation-rerank-invalid.md) | error | a recommendation rerank setting is out of range or projects a hashed or secret property |
| [`SEARCH_ANALYZER_LANGUAGE_NOT_SUPPORTED`](search-analyzer-language-not-supported.md) | error | a property sets a folding or turkish search analyzer on a service whose generation language does not define it in its indexes |
| [`SESSION_FIELD_UNKNOWN`](session-field-unknown.md) | warning | a script reads this.session.<field> that no session carries |
| [`SLUG_GET_API_SOURCE_NOT_UNIQUE`](slug-get-api-source-not-unique.md) | error | the object of a slugSettings property has no get api or several, so the by-slug api has no single rule set to copy |
| [`SLUG_GET_API_SOURCE_UNSUPPORTED`](slug-get-api-source-unsupported.md) | error | the get api a by-slug api would be copied from does not select by id |
| [`SLUG_SCOPE_INVALID`](slug-scope-invalid.md) | error | the scope of a slugSettings property does not fit the object |
| [`SLUG_SETTINGS_LANGUAGE_UNSUPPORTED`](slug-settings-language-unsupported.md) | error | a slugSettings property sits in a service generated for a lane that has no slug minter yet |
| [`SLUG_SETTINGS_PROPERTY_CONFLICT`](slug-settings-property-conflict.md) | error | a slugSettings property cannot hold a minted write-once slug |
| [`SLUG_SOURCE_INVALID`](slug-source-invalid.md) | error | the sourceFormula of a slugSettings property is empty, unparsable or reads something other than the object columns |
| [`TARGET_OBJECT_NOT_FOUND`](target-object-not-found.md) | error | a fetch action targets a data object that does not exist |
| [`UNDEFINED_BUCKET_GATE_ROLE`](undefined-bucket-gate-role.md) | warning | a bucket authorization role list names a role that is not defined |
| [`UNKNOWN_SELF_APPROVAL_TOOL`](unknown-self-approval-tool.md) | error | a selfApprovalTools entry names no tool registered by its toolSettings section |
| [`UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED`](update-delete-where-clause-unaddressed.md) | error | an id-less update or delete whose fullWhereClause names no row |
| [`VALIDATION_ERROR_CODE_INVALID`](validation-error-code-invalid.md) | error | a validation action's errorCode is not an UPPER_SNAKE code of at most 64 characters |
| [`WAITINGROOM_TRANSPORT_NOT_SERVED`](waitingroom-transport-not-served.md) | warning | a waiting room asks for a websocket position channel, which no service serves yet |

Related: [Rules the validator enforces](../validator-rules.md).
