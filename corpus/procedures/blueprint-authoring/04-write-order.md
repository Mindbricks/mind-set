# Blueprint authoring, section 4: Write order

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA4.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 4. Write order (progression for a new service)

**The target shape.** This is the basic JSON structure of one service subtree:
what a fully-populated `services/<name>` subtree of `blueprint.json` holds and what
your writes incrementally build. You NEVER write this whole document in one
call (see the progression below); it is the mental map. MScript values inside
JSON are always descriptor objects (`{ "js": "..." }`), never bare strings.

```jsonc
{
  "serviceSettings": {
    "serviceBasics":  { "name": "order", "description": "..." },
    // ServiceOptions has NO `serviceRequiresLogin` — it was RETIRED (#1168)
    // and a stray key is stripped without an error. Per-API login is
    // `authOptions.loginRequired`; `serviceAllowsUserToLogin` is a different
    // flag (this service issues logins) and stays false.
    "serviceOptions": { "dbType": "postgresql",
                        "dataModelName": "order", "useSoftDelete": true }
  },
  "dataObjects": {                    // named-item chapter: one submodule per object
    "order": {
      "objectSettings": {
        "basicSettings": { "name": "order", "description": "...", "useSoftDelete": true },
        "authorization": { "dataObjectAccess": "accessProtected",
                           "objectDataIsInTenantLevel": false },
        "compositeIndexSettings": []  // omit when none
        // business-specific opt-in blocks activate patterns here:
        // "checkout": {...}, "subscription": {...}, "ledgerSettings": {...},
        // "membershipSettings": {...}, "invoicing": {...}, "fiscalization": {...},
        // "redisEntityCacheSettings": {...}, "graphProjection": {...}
      },
      "properties": [                 // ARRAY of property chapters; name inside basicSettings
        { "basicSettings": { "name": "title", "type": "String",
                             "isRequired": true, "allowUpdate": true },
          "indexSettings": { "indexedInDb": true, "unique": false } },
        { "basicSettings": { "name": "status", "type": "Enum", "isRequired": true,
                             "enumOptions": ["draft", "submitted"], "isFilterParameter": true } },
        { "basicSettings": { "name": "ownerId", "type": "ID",
                             "isRequired": true, "allowUpdate": false },
          "sessionSettings": { "sessionParam": "userId", "isOwnerField": true } },
        { "basicSettings": { "name": "categoryId", "type": "ID", "isRequired": true },
          // onDeleteAction is REQUIRED — there is no schema default (§7)
          "relationSettings": { "relationName": "orderCategory",
                                "relationTargetObject": "category",
                                "relationTargetKey": "id",
                                "onDeleteAction": "doNothing" } }
      ]
    }
  },
  "businessLogic": {                  // named-item chapter: one BusinessApi per entry.
    // VERIFIED SHAPE (pilot 2026-09-16): a BusinessApi is NESTED into chapters —
    // basics / parameters / controllers / query / actions / workflow. The FLAT
    // form (apiOptions at the API root) is REJECTED with UNKNOWN_PROPERTY; the
    // validator's `allowed` list and reference/ontology/BusinessApi.md are the
    // authority when in doubt.
    "createOrder": {
      "basics": {
        "apiOptions":  { "name": "createOrder", "dataObjectName": "order",
                         "crudType": "create", "apiDescription": "..." },
        "authOptions": { "loginRequired": true }
      },
      "parameters": {
        // `httpLocation` is REQUIRED on every parameter (no schema default,
        // so an omitted one is REQUIRED_FIELD_MISSING). `dataPath` is where
        // the value sits INSIDE that source; it is OPTIONAL and falls back
        // to the parameter's own name. Write it anyway on every parameter:
        // the explicit path is what survives a later rename, and it is the
        // only way to say "this parameter reads a DIFFERENT key".
        "requestParameters": [
          { "name": "title", "type": "String", "required": true,
            "httpLocation": "body", "dataPath": "title" }
        ]
      },
      "controllers": {
        // routePath is FLAT on restSettings — the old `configuration` wrapper is
        // legacy (auto-lifted with a notice, #134): never author it.
        "restSettings": { "hasRestController": true, "routePath": "/orders" }
      },
      "query": {
        "dataClauseItems": [
          { "name": "title",  "value": { "js": "this.title" } },
          { "name": "status", "value": { "js": "this.status || 'draft'" } }
        ]
      }
    },
    "getOrder": {
      "basics": {
        "apiOptions":  { "name": "getOrder", "dataObjectName": "order", "crudType": "get" },
        "authOptions": { "loginRequired": true, "ownershipCheck": true }
      },
      "controllers": {
        "restSettings": { "hasRestController": true, "routePath": "/orders/:orderId" }
      }
      // query{whereClause,selectClause,listOptions,paginationOptions,getOptions,
      // deleteOptions}, actions and workflow join the same nesting as needed.
      // A SortByItem inside listOptions is { "name": <required label>,
      // "property": <field>, "order": "asc"|"desc" }.
    }
  }
  // optional chapters as the design needs them: "library", "edgeControllers",
  // "realtimeHubs", "eventSubscriptions", "dbBuckets", "remoteBuckets",
  // "computeJobs", "waitingRooms", "shoppingCartConfig", "oauthFlows",
  // "graphLayer", "seedData"
}
```

One bundled write per asset — never the whole service in one payload (one
validation error rejects the whole call and errors stop naming the field), and
never per-property writes for a new object (5-10x the calls for nothing).

The prose-documentation fields ride the same bundled writes: `frontendDocument`
(and, on APIs, `testingNotes`) live ONE LEVEL DEEPER than the asset root —
`serviceSettings/serviceBasics`, `objectSettings/basicSettings`, and
`apiOptions` respectively; the truncated paths (`.../dataObjects/<obj>/
frontendDocument`) are rejected as unknown properties. Fill them inline in
each asset's write — a second per-asset pass just for these fields is the
per-property antipattern in different clothes.

1. **Service root** — minimal settings only, no dataObjects/businessLogic yet:
   write `services/<name>` as `{ serviceSettings: { serviceBasics:
   {...}, serviceOptions: { dbType, dataModelName, useSoftDelete } } }`.
2. **Each DataObject — ONE bundled write at the object root**, `objectSettings`
   plus the FULL `properties` array in the same payload:
   - `properties` is a JSON ARRAY of property objects (name inside
     `basicSettings.name`) — the keyed-object form is rejected with "Value
     must be an array"; fix the shape, do NOT fall back to per-property
     writes.
   - Activation is by BLOCK PRESENCE — populate at most one of
     `relationSettings` (foreign-key reference; the property still appears in
     API arrays as normal input), `sessionSettings` (`sessionParam`,
     `isOwnerField?` — auto-injected from session; OMIT from every API's
     arrays), `staticJoin` (auto-resolved from a related row; OMIT from API
     arrays).
   - Enum properties MUST set `basicSettings.enumOptions` (>= 2 values, valid
     code identifiers) directly on basicSettings — there is no `enumSettings`
     block.
   - `basicSettings.isFilterParameter: true` auto-exposes the property as a
     query filter on every `list` API — mark it deliberately, never on
     sensitive/system fields.
3. **Each BusinessApi — ONE bundled write at the API root**
   (`services/<name>/businessLogic/<ApiName>`): `apiOptions` plus ONLY the
   sections the API needs. Omit unused sections — no empty placeholders.
   There is no `autoParams`, no `customParameters`, no `dataClause: {...}`
   object on the API root: inputs are `requestParameters[]`, written columns
   are `dataClauseItems[]` (see §5).
4. **Library functions, realtime hubs, edge controllers, event subscriptions**
   — one bundled write per item at its own named-item path.

Per-section writes (`.../businessLogic/<ApiName>/authOptions`) are reserved for
the fix loop (a validation error naming a single sub-path) and change requests
— never the primary build pattern.

**Creation-stamped destination bootstrap:** preserve
`authentication/loginDefinition/userSettings.superAdminIdentifier` and
`.superAdminPassword` through narrow merges. Omission is safe only when the
destination fields exist and are not nulled; full replacement may discard
them. Dropping `.superAdminPassword` or retaining a redaction placeholder
produces `SUPERADMIN_PASSWORD_MISSING`: root, `loginDefinition` and
`userSettings` replacements are refused; an `authentication` replacement
may persist with the error, and strict auth build refuses that blueprint.
Never echo invented or source-project values. Sanctioned imports and
owner-authorized new-destination setup follow `auth-blueprint.md` section 4;
insert-only seeding does not rotate an existing account.

**Deactivating things.** Omission never deactivates. To turn an activation
block off, set that block to an explicit `null` (switching
forms: null the old block and populate the new one in the same edit). Clear
enums with `basicSettings.enumOptions: null`.

**Exact section names.** Names must match the ontology exactly — invented
names (`staticJoinSettings`, `sessionConfig`, `enumSettings`) are silently
ignored and only surface at validation. When unsure, the referenced-type
ontology is cheaper than a retry.

**Omit default-equal values.** A property you leave out means its default:
the compiler fills it in one step before validation and the build, so writing
`"blockMcp": false` or `"onNotFound": "throw404"` only costs tokens. Write a
value when it differs from the default, or when its presence is judged. These
are never filled in, so leaving one out is not the same as writing its default:
the authorization fields `checkRoles`, `absoluteRoles`, `parentOwnershipChecks`,
`ownershipCheck` and `M2MAllowed`; an api's `raiseApiEvent`, a delete api's and
an object's `useSoftDelete`, a gRPC `responseType` and a cron api's
`singleReplica`; a property's `isRequired`; an
object's `objectDataIsInTenantLevel`; every provider's and enterprise integration's brand (`provider`,
and `kind`, `engine`, `surface`, `platform`, the service `dbType`); a decision's
`onLowConfidence` (it escalates when `escalateTo` is set) and a fuzzy filter
cache's `enabled`; a bucket's `virusScan` (a public bucket is scanned); the
authentication switches `useJWTForAuthentication`, `emailVerificationIsActive`,
`email2FactorIsActive`, `passwordResetByEmailIsActive`, `verificationMode` and
the auth `httpPort`; a resource graph's `denyOverridesAllow`, a transcription's
`diarization`, a cart's `redeemPoints` route, a fiscalization's
`lookupIndividuals`, a legacy Microsoft login's `tenant`, the login
requirement `emailVerificationRequiredForLogin`; every capability flag of a
payment, fiscal, invoice or decision provider's `capabilities` block (an
omitted flag is the brand's default, only a written one overrides it):
`supportsOneTime`, `supportsRefundsFull`, `supportsRefundsPartial`,
`supportsSubscriptions`, `supportsProration`, `supportsMarketplace`,
`supportsConnectedKYC`, `supportsDisputes`, `supportsSavedCards`,
`supportsApplePayGooglePay`, `supports3DSecure`, `isMerchantOfRecord`,
`supportsClearance`, `supportsExchange`, `supportsReporting`,
`supportsValidation`, `supportsSigning`, `supportsCancellation`,
`supportsCreditNote`, `supportsStatusQuery`, `supportsInboundDocuments`,
`supportsArchiving`, `supportsBuyerLookup`, `supportsFinalization`,
`supportsCollection`, `supportsCreditNotes`, `supportsPartialPayments`,
`supportsCustomerBalance`, `supportsVoid`, `supportsPdfRendering`,
`supportsNumbering`, `supportsNoul`, `supportsChoice`, `supportsScore`; and
the `superAdminIdentifier` / `superAdminPassword` pair. This applies to
properties, not sections: an omitted section stays absent, which is not the
same as a section holding only defaults (see "Deactivating things").
Each property's default is in the spec brief of its pattern
(`spec/<Pattern>.brief.md`, the default column); a value you do not see in
`blueprint.json` has that default, and `mindset validate` accepts the omission.

**Shorthand input forms.** Three short forms are accepted in `blueprint.json`.
A compiler's expand step rewrites each one into the long form before it
validates and compiles, and `mindset validate` reads them the same way: it
checks the long form and reports each shorthand as a `NOTE <json.path>
shorthand ...` line that names what it became (a note, never an error). Your
file keeps what you wrote; nothing rewrites it. Use them for new properties and
plain crud APIs; write the long form for anything else.

```json
{
  "dataObjects": [
    {
      "objectSettings": { "basicSettings": { "name": "order" } },
      "properties": [
        "title:String!",
        "notes:Text",
        "tags:String[]",
        { "name": "dueDate", "type": "Date", "required": false },
        "customerId:ref(customer)!",
        { "name": "reviewerId", "ref": "customer", "required": false }
      ]
    }
  ],
  "businessLogic": [
    { "basics": { "apiOptions": { "crudType": "get", "dataObjectName": "order" } } },
    { "basics": { "apiOptions": { "crudType": "list", "dataObjectName": "order",
                                  "apiDescription": "Lists the orders." } } },
    { "basics": { "apiOptions": { "crudType": "create", "dataObjectName": "order" } },
      "parameters": { "requestParameters": [
        { "name": "title", "type": "String", "required": true, "httpLocation": "body" },
        { "name": "customerId", "type": "ID", "required": true, "httpLocation": "body" } ] },
      "query": { "dataClauseItems": [
        { "name": "title", "value": { "js": "this.title" } },
        { "name": "customerId", "value": { "js": "this.customerId" } } ] } }
  ]
}
```

- A property string is `<name>[:<Type>][!][[]]`: `Type` is a `DataTypes` value
  (default `String`), `!` means `isRequired: true` and no `!` writes
  `isRequired: false`, `[]` means `isArray: true`. It becomes
  `{ "basicSettings": { "name", "type", "isRequired", "isArray"? } }`.
- `<name>:ref(<object>)` and `{ "name", "ref": "<object>" }` (also
  `"<service>:<object>"`) become an `ID` property with
  `relationSettings.relationTargetObject`, `relationTargetKey: "id"` and
  `relationName` = the property name without a trailing `Id` (`customerId` ->
  `customer`). A required one (`!`, or `"required": true`) gets
  `onDeleteAction: "doDelete"` and `relationIsRequired: true`, any other
  `onDeleteAction: "setNull"`. Write a `relationSettings` key beside `ref` to
  choose another value (`onDeleteAction`, `relationName`, ...): an authored
  value wins. An authored `type` is kept. Do not write
  `relationTargetObject` beside `ref`: then `ref` is not read and the
  property fails validation.
- `{ "name", "type", "required" }` at the property's top level moves into
  `basicSettings` (`required` becomes `isRequired`).
- An API whose only content is `basics.apiOptions` with `crudType` and
  `dataObjectName` (plus optionally `name`, `apiDescription`,
  `basics.authOptions`, `parameters` and `query` with `dataClauseItems` /
  `whereClause`), with no `controllers`, gets the name
  `<crudType><Object>` (`getOrder`, `createOrder`, `updateOrder`,
  `deleteOrder`) or `list<Object>s` (`listOrders`: a fixed `s`; write `name`
  for an irregular plural) and a REST controller on the `$default` route, which
  addresses `get` / `update` / `delete` by `/:<object>Id`. Any other section
  or key (`actions`, `workflow`, `controllers`, another `query` or
  `apiOptions` key) means the long form.
- A parameter takes `required`, not `isRequired`.

A string that does not match the grammar (`price:Money`) stays a string and
fails validation; fix it or write the long form.
