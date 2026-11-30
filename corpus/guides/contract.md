# Reading a blueprint as a contract

A compiled OpenAPPL project is fully described by its blueprint. Routes, request and
response shapes, error bodies, events and the functions authored code can call all follow
from it by fixed rules, the same for every conformant compiler. Code that lives around
the generated system (a frontend, a client SDK, an integration, tests, and the library
functions and edge controllers inside the blueprint) can therefore be written against the
blueprint alone.

This guide is the method. The rules come from Part 3 of the OpenAPPL specification:
chapter 5, Business API semantics (`../openappl/compiler/05-business-apis.md`), chapter
12, Derived surface (`../openappl/compiler/12-derived-surface.md`), and the event bus
contract of chapter 7, summarised in section 7 below. Where Part 3 marks a rule "To
verify", test it against a running system before you rely on it.

The backend is not part of this method. It is the compiler's output; you do not write it.
When your code needs something the blueprint does not declare, the blueprint changes,
not the backend.

**This file is the card.** It holds the steps and every rule of the method as an id
(`CT<page>.<k>`), one line each. The full text (tables, derivation rules, the worked example)
is in pages in `contract/` next to this file: open one when a step or a rule needs its detail,
once per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-kinds-and-addresses.md`](contract/01-kinds-and-addresses.md) | API kinds, service names |
| 2 | [`02-routes.md`](contract/02-routes.md) | method, path, parameters, auth |
| 3 | [`03-responses-and-data.md`](contract/03-responses-and-data.md) | bodies, paging, errors, types |
| 4 | [`04-derived-surface-and-events.md`](contract/04-derived-surface-and-events.md) | what patterns add, events |
| 5 | [`05-worked-example.md`](contract/05-worked-example.md) | the `shop` blueprint |
| 6 | [`06-checklist-and-frontend.md`](contract/06-checklist-and-frontend.md) | before you ship, a frontend |

## The steps

1. List the services and their codenames from the blueprint (§1).
2. For each API you call, derive method, route, parameters and auth (§2).
3. Read its success body, paging and error codes, and the wire types (§3).
4. List what each high-level pattern adds and the events you consume (§4); §5 shows it whole.
5. Check the code against the checklist and, for a frontend, its rules (§6).

## Rules (id and one line; the page holds the full text)

### 1. Kinds of API, addresses: [`01-kinds-and-addresses.md`](contract/01-kinds-and-addresses.md)

- **CT1.1 Declared**, **Lowered** and **Implicit** APIs are all a client sees.
- **CT1.2 service codename** is `<projectCodename>-<serviceName>-service`, lower-cased.
- **CT1.3 System services** appear when the blueprint turns them on: `auth`, `notification`, `agentHub`, `bff`.
- **CT1.4 base address** is configuration; every business route also answers under `/v1`.

### 2. Routes: [`02-routes.md`](contract/02-routes.md)

- **CT2.1 Method and success status by `crudType`**: create POST 201, get/list GET, update PATCH, delete DELETE.
- **CT2.2 Path**: an explicit `routePath` as written, else derived from the API name.
- **CT2.3 Parameters**: `httpLocation` defaults to query on GET/DELETE, body otherwise; missing required = 400.
- **CT2.4 `query.dataClauseItems`** say which request fields are stored and which the server sets.
- **CT2.5 Authorization at a glance**: login 401, roles 403, ownership 404/403, other tenant 404.

### 3. Responses, data: [`03-responses-and-data.md`](contract/03-responses-and-data.md)

- **CT3.1 Success**: the record at the top level with `_type`; a list is `{ data, paging }`; no wrapper.
- **CT3.2 `actionFailures`** means the write committed; show the result, warn.
- **CT3.3 Paging**: `page` from 1, `pageSize` 1-1000; cursor mode has `nextCursor` and no total.
- **CT3.4 Errors** are RFC 9457 problem documents: branch on `status` and `errorCode`, never `detail`.
- **CT3.5 `retryable: true`** marks the only failures to retry.
- **CT3.6 system fields** `id`, `createdAt`, `updatedAt`, `isActive`, the tenant id, `_type`; secrets never appear.

### 4. Derived surface, events: [`04-derived-surface-and-events.md`](contract/04-derived-surface-and-events.md)

- **CT4.1 Lowered data objects and APIs** per pattern are listed before you write a client or a test.
- **CT4.2 Implicit routes**: use only those with a public contract; `/admin/...` is for operators.
- **CT4.3 Implicit storage** is not interface: no raw tables, indices or cache keys.
- **CT4.4 The library surface**: `LIB`, `LIB.common`, `API.<name>`, the data-access operations; nothing internal.
- **CT4.5 Topics**: data change, API event, authored event, payment status; ask for `raisedEventTopic`.
- **CT4.6 The envelope** carries `type`, `data`, `old`, `actor`; never a secret.
- **CT4.7 Delivery** is at least once and unordered: deduplicate on `id`, order by `data.updatedAt`.

### 5. Worked example: [`05-worked-example.md`](contract/05-worked-example.md)

- **CT5.1 The checkout flow a frontend implements**: create, start payment, follow `nextAction`, poll.
- **CT5.2 what the frontend does not do**: confirm on the server, write `status`, call the webhook.

### 6. Checklist, frontend: [`06-checklist-and-frontend.md`](contract/06-checklist-and-frontend.md)

- **CT6.1 Every route, field and status** your code uses is traced to the blueprint, Part 3 or a running system.
- **CT6.2 A missing capability** is a blueprint change, never patched into generated code.
- **CT6.3 Never mock, stub or fake a backend response.** A screen with no API is a **contract gap**.
- **CT6.4 Never call the BFF service.** Read a DataView through its consuming service's API.
- **CT6.5 Tenancy is a screen question, not only a header.** Never ask a user to type a codename.
- **CT6.6 A `(proposed)` exclusion in `frontend-spec` is not the user's word.**
- **CT6.7 Routes are copied, never composed.**
- **CT6.8 Prompts and specs are inputs**; the blueprint and the compiled system are the contract.
