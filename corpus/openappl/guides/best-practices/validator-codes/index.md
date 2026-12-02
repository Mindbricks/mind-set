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
| [`COMPOSITE_INDEX_NULLABLE_MEMBER`](composite-index-nullable-member.md) | warning | a composite index with an upsert or reject policy includes a member that may be NULL |
| [`CRUD_DELETE_ROUTE_ABSENT`](crud-delete-route-absent.md) | warning | a data object has create, update and read APIs but no way to retire a row |
| [`CUSTOM_VARIABLE_SECRET_SHAPED_PLAIN`](custom-variable-secret-shaped-plain.md) | warning | a custom variable has a secret-shaped name but says secret: false |
| [`EXPERIMENTAL_ELEMENT_IN_USE`](experimental-element-in-use.md) | warning | the blueprint uses an experimental pattern or property |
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
| [`RECOMMENDATION_ONE_MAPPING_AWAY`](recommendation-one-mapping-away.md) | warning | a recommendation list needs one more field mapped on an interaction source before it can be used |
| [`SESSION_FIELD_UNKNOWN`](session-field-unknown.md) | warning | a script reads this.session.<field> that no session carries |
| [`TARGET_OBJECT_NOT_FOUND`](target-object-not-found.md) | error | a fetch action targets a data object that does not exist |
| [`UNDEFINED_BUCKET_GATE_ROLE`](undefined-bucket-gate-role.md) | warning | a bucket authorization role list names a role that is not defined |
| [`UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED`](update-delete-where-clause-unaddressed.md) | error | an id-less update or delete whose fullWhereClause names no row |
| [`VALIDATION_ERROR_CODE_INVALID`](validation-error-code-invalid.md) | error | a validation action's errorCode is not an UPPER_SNAKE code of at most 64 characters |

Related: [Rules the validator enforces](../validator-rules.md).
