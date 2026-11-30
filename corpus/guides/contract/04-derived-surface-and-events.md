# Contract, page 4: the derived surface, events

One section page of the contract guide. The card [`../contract.md`](../contract.md) holds the steps and one line
per rule (ids `CT4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`contract.md`); the card's section table says which page holds it.

## 6. The derived surface

A blueprint declares less than the compiled project contains. Before you write a client
or a test, list for each high-level pattern in the blueprint what it adds
(chapter 12):

- **Lowered data objects and APIs** (12.1). The tables there give the data objects
  (`sys_<X>Payment`, `sys_<X>ModerationReview`, ...) and the business APIs
  (`get<X>PaymentByOrderId`, `list<X>ModerationQueue`, ...) per trigger, where `X` is the
  declared object. Their routes and envelopes follow sections 3 and 4.
- **Implicit routes** (12.2). Every service has `GET /health`, `GET /health/ready`,
  `GET /openapi.json` and `GET /swagger`; settings add more: geo routes, bucket upload and
  download routes, payment routes and the provider webhook, cron-job routes, edge
  controllers under `/edge`. Use only the routes with a public contract; operational
  routes (`/admin/...`) are for operators.
- **Implicit storage** (12.3) is not interface. Do not read raw system tables, search
  indices or cache keys from client code.
- **The library surface** (12.4) is what code inside the blueprint can call:
  - `LIB.<name>`: the service's authored library functions;
  - `LIB.common`: shared helpers (`slugify`, `md5`, `intHash` are required in every
    compiler; `newUUID`, `hashString` and others are recommended);
  - `LIB.dataViews.<view>(filter, options)` and `LIB.serviceFiles` when declared;
  - `API.<name>`: the service's own APIs that allow internal calls;
  - the data-access operations of each stored object (`get<Obj>AggById`,
    `get<Obj>By<Property>`, `get<Obj>ListByMQuery`, `updateWhere`, ...).

  Library code that imports a compiler's internal modules is not portable; keep to these
  names.

## 7. Events

Services announce changes on a logical event bus (Part 3, chapter 7). Integrations,
realtime clients and tests can consume them.

### Topics

| Family | Topic | Raised by |
|---|---|---|
| Data change | `<serviceCodename>-dbevent-<objectname>-created`, `-updated`, `-deleted` | every write to a stored object, unless `objectSettings.basicSettings.publishDbEvents` is `false` |
| API event | `<serviceCodename>-<suffix>` | an API with `apiOptions.raiseApiEvent: true` |
| Authored event | `<projectCodename>-<topic>` | a `PublishEventAction` |
| Payment status | `<objectName>-payment-updated`, `<objectName>-payment-paymentdone` | checkout objects |

The API event suffix is `apiOptions.raisedEventTopic` when set (lower-cased). Otherwise it
is derived from the API name: resource plus the passive form of the verb, with `get`
read as `retrieve` (`getBasketItem` gives `basketitem-retrieved`, `clearBasket` gives
`basket-cleared`). For names that are not plain CRUD verbs, ask for an explicit
`raisedEventTopic` rather than guessing the English passive.

### The envelope

```json
{
  "id": "0b7d6f0e-3c1e-4a51-9a7e-5d1d8c2f9b11",
  "type": "order.created",
  "source": "shopfront-sales-service",
  "time": "2026-11-12T08:15:30.123Z",
  "requestId": "6f1c...",
  "actor": { "userId": "...", "sessionId": "...", "tenantId": "...", "roleId": "user" },
  "data": { "id": "...", "status": "pending", "_type": "order" },
  "old": null
}
```

- `type` is `<object>.<created|updated|deleted|retrieved|listed>` (an API event's `type`
  is its CRUD type, not its topic); for an authored event it is the topic.
- `data` is the record (an array for the event of a list API); `old` is the record
  before the change on updates.
- No token, credential or secret property is ever in an envelope.

### Delivery

- At least once: a consumer must tolerate duplicates. Deduplicate on the envelope `id`.
- No ordering, not even for one record: use `data.updatedAt` when order matters.
- An event is published only after the change committed; an API event only after a
  successful response.
