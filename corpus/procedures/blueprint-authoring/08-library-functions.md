# Blueprint authoring, section 8: Library functions

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA8.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 8. Library functions (when the spec needs one)

**The shape first — `LibModule` has exactly THREE fields.** One bundled write
per function at `services/<name>/library/functions/<moduleName>`:

```json
{ "moduleName": "listCartLines",
  "moduleBody": { "js": "module.exports = async function listCartLines(userId) { … };" } }
```

`moduleName` and `moduleBody` are BOTH required; the third, `publishes`, is
an optional list of the Kafka topics the body publishes with
`ServicePublisher` (it defaults to `[]`). Declare every such topic there,
named as it goes on the wire (`<codename>-<service>-service-<event>` in a
service's framework namespace) — the producer census cannot see inside the
body, so an undeclared topic makes its listeners producerless
(`KAFKA_TOPIC_NO_PRODUCER` at design time). Only `functions` and
`edgeFunctions` publish; code that is not a library module declares on
`serviceSettings.serviceOptions.publishes`. Those three are ALL there is:
there is no `description`, no `name`, no `body`, no `moduleExtension`, no
`parameters`/`returns` — a payload carrying them answers one
`UNKNOWN_PROPERTY` per key (a pilot dry-run collected 16 errors from one
invented shape). `moduleBody` is the multi-language envelope keyed by
language/format (`js` / `ts` / `python` / `csharp` / `go` / `rust` / `java` /
`php` for code, `html` / `txt` / `svg` / `ejs` / `json` for assets); nodejs
prefers `ts` then `js`, and a code function with no body for the target
language emits a failing `TODO(lib)` stub plus a warning rather than failing
the build. The same shape serves `library/edgeFunctions`, `library/templates`,
`library/assets` and `library/public`. Document the function in its own body
comment — there is nowhere else to put it.

The body is real source in the service's target language, not translated
MScript. Keep an existing module's JS/TS source while adding its native
`moduleBody.csharp` for .NET. A missing native body is a warning plus a
runtime-failing stub, never a library bridge. Use the current invocation and
DbLayer contracts in the data-layer chapter (`openappl/compiler/04-data-layer.md`),
including typed C# Invoke
metadata where appropriate. Generation/compiler/publication success is not
behavioral parity; inspect missing-body warnings and exercise real callers.

For **Node** bodies, import
priority: **`dbLayer`** (generated per-object CRUD/query/stats helpers — the
answer 95% of the time; keeps PG + ES + Kafka consistent) > **`serviceCommon`**
(`ServicePublisher`, `ServiceIndexer`, `fetchRemoteObjectByMQuery` /
`fetchRemoteListByMQuery` for cross-service reads — never touch another
service's tables; the fetchers return `null`/`[]` on a miss and never throw,
so a silent empty result means the query missed, not that the call worked) >
**`common`** (crypto/JWT/redis/kafka/http utilities) >
**`models`** (raw ORM — bypasses validations, ES sync, events; emergency only).
Always pass the Business API context (`this`) as the last argument of dbLayer
writes so events and traces carry the session. Discover the real generated
names in the data-layer chapter (`openappl/compiler/04-data-layer.md`); do not guess. MQuery filters are
db-agnostic (`{ status: 'active' }`, `{ age: { $gte: 18 } }`). Index naming:
`ServiceIndexer` namespaces every index with the project codename
(`<codename>_<object>`) — the index the service itself reads; the low-level
`ElasticIndexer` takes the name verbatim and refuses an unnamespaced one, so
manual index work goes through `ServiceIndexer` unless you are deliberately
addressing a foreign index by its full name.

**Design-time files (agreement texts, JSON tables, images) are service
files, not assets.** Record each one in the manifest at
`services/<svc>/serviceFiles/manifest`: `path` (such as `legal/terms-v3.md`),
`visibility` (`public`/`private`, default `private`), `contentType`, and the
`size` and `sha256` of the bytes, and keep the bytes with the service (a
manifest entry whose bytes are missing fails the build).
Limits: 10 MB per file, 100 MB per project. A public file is served at
`<service base URL>/service-files/<path>` (HTML/SVG inline under a sandbox
CSP, JS/XML as an attachment); every file is read in the service with the
SYNCHRONOUS `LIB.serviceFiles.text|json|bytes|info|has('<path>')` (no
`await`), for example an `AddToContextAction` value
`LIB.serviceFiles.text('legal/terms-v3.md')`. Use a literal path so
validation can check it (`LIB_SERVICE_FILE_UNKNOWN`). Node.js services only
for the route and the accessor. A new or replaced file reaches the running
service only after a rebuild and a deploy. **Private is not secret**: the
file is committed to the service repo and shipped in its image, readable by
anyone who can read that source or the image. Never put a credential in
one; the upload refuses text that looks like one (`SECRET_IN_SERVICE_FILE`).
Guide: `guides/composition/service-files.md`.

**Scheduled library code is a service cron job.** To run a library function
on a schedule, add `services/<svc>/cronJobs/<name>`:
`{ "jobBasics": { "name", "libFunction", "timeoutSeconds"?, "enabled"?,
"description"? }, "scheduleSettings": { "cronExpression", "runMode"?,
"timezone"?, "runOnStartup"? } }` (two sections; a field straight on the job
is refused). `jobBasics.libFunction` is a `library/functions` moduleName (not an edge function,
CRON_JOB_LIB_FUNCTION_NOT_FOUND); the function receives one `ctx`
(`jobName`, `runId`, `scheduledAt`, `lastSuccessAt`, `trigger`, `signal`) and
succeeds by returning, fails by throwing. One replica runs each tick (a
`sys_cronJobRun` claim row), every run is recorded, and operators read and
trigger jobs at `GET /cron-jobs`, `GET /cron-jobs/:name/runs` and
`POST /cron-jobs/:name/run`. `runMode`: `always` (default), `onceEver` (stops
for good after the first success: the tool for an urgent data move, with an
idempotent function, removed in the next version) or `oncePerStart` (once per
start era: a new build, a new deployment revision such as a rollout restart,
or every replica stopped). Use a Business API
`cronSettings` cron controller instead when the work is API-shaped
(parameters, actions, events); on nodejs, rust and python a cron controller runs on one
replica per tick (`cronSettings.singleReplica`, default true, claimed in
`sys_cronJobRun`); `"singleReplica": false` and the other languages run it on
EVERY replica (rust / python on mongodb too). Cron jobs are nodejs, rust and python only, rust and python on a
relational service (CRON_JOBS_MONGODB_UNSUPPORTED on mongodb; CRON_JOBS_LANGUAGE_NOT_PORTED on another
language). Guide: `guides/business-apis/scheduled-business.md`.
