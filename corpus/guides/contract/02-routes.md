# Contract, page 2: routes

One section page of the contract guide. The card [`../contract.md`](../contract.md) holds the steps and one line
per rule (ids `CT2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`contract.md`); the card's section table says which page holds it.

## 3. Routes

### Method and success status by `crudType`

| `crudType` | Method | Success | Addresses |
|---|---|---|---|
| `create` | `POST` | 201 | a new record |
| `get` | `GET` | 200 | one record |
| `list` | `GET` | 200 | a page of records |
| `update` | `PATCH` | 200 | one record |
| `delete` | `DELETE` | 200 | one record |

`controllers.restSettings.forcePOSTMethod: true` makes any API a `POST`. `GET` and
`DELETE` carry no body. An API with `controllers.restSettings.hasRestController: false`
has no route at all.

### Path

- An explicit `controllers.restSettings.routePath` is used as written (a leading `/v1` is
  dropped; `:name` segments are path parameters).
- Otherwise the path is derived from the API name and the data object:
  1. Split the camelCase name: the first word is the action, the rest (joined,
     lower-cased) is the resource. A one-word name has the action `do`.
  2. Action `get`, `list`, `create`, `update` or `delete` with the object's name (or its
     plural) as resource: the path is the plural of the object name, lower-cased.
  3. One of those five actions with another resource: the path is that resource.
  4. Any other verb: action plus resource, lower-cased, not pluralised.
  5. `create` and `list` use `/<path>`; `get`, `update` and `delete` use
     `/<path>/:<objectName>Id`.
  6. A single non-`id` select-by field gives `/<path>/:<field>`.

| API | Object | Route |
|---|---|---|
| `createOrder` | `order` | `POST /orders` |
| `getOrderItem` | `orderItem` | `GET /orderitems/:orderItemId` |
| `publishOrder` (update) | `order` | `PATCH /publishorder/:orderId` |
| `clearBasket` (delete) | `basketItem` | `DELETE /clearbasket/:basketItemId` |

Irregular plurals follow the reference's English pluralisation. When a name is not a
plain noun, prefer to read the route from the service's published API description
(`GET /openapi.json`) of a running system, or ask for an explicit `routePath`.

### Parameters

Each entry of `parameters.requestParameters[]` is a request field:

- `name` is the field name; `type` its OpenAPPL type (section 5); `required` makes it
  mandatory.
- `httpLocation` says where it is read: `body`, `query`, `urlpath`, `header`, `cookie`,
  `bearer`, `session` or `request`. When it is not given, it is `query` for `GET` and
  `DELETE` and `body` otherwise. A path parameter wins over a body field of the same name.
- A missing required parameter answers 400, listing every missing one. A malformed id
  answers 400.
- `session` and `request` parameters are filled by the system, not sent by the client.

What the API stores is in `query.dataClauseItems`: each entry names a property and the
expression that fills it (`this.<param>` for a request value, `this.session.userId` for
the caller). Read it to know which request fields matter and which values the server sets
by itself.

### Authorization at a glance

| Blueprint | What the client must send or expect |
|---|---|
| `authOptions.loginRequired: true` | a session token; 401 `UNAUTHORIZED` without one |
| `authOptions.checkRoles` | a session with one of the roles; 403 otherwise |
| `authOptions.ownershipCheck: true` | get, update, delete: 404 when no record is in scope, 403 when it belongs to someone else; list: only the caller's records |
| a tenant-scoped object in a multi-tenant project | the tenant (from the session, or the tenant header); a record of another tenant answers 404 |
| `authOptions.loginRequired: false` | no token needed; the where clause decides what anonymous callers see |

Request headers:

| Purpose | Header |
|---|---|
| Session token | `Authorization: Bearer <token>`, or the header or cookie `<projectCodename>-access-token` |
| Tenant | `mbx-<tenantName>-codename` (configurable) |
| Correlation | `x-request-id` (echoed as `X-Request-Id`) |
| Idempotency | `api-idempotency-key`, when `apiOptions.useIdempotencyKey: true` |
| Message language | `Accept-Language` |

The login API of the authentication service returns `accessToken` (and `refreshToken`
when enabled) in its body and sets the session cookie.
