# Core rules

The rules every OpenAPPL skill applies, each as an id (`CR<n>`) and one line that states the
rule completely. The skills and the procedure cards cite these ids instead of restating the
rule. The reasoning, the shapes and the examples live in the page each line links: open that
page when a line is not enough, once per run.

## Writing the blueprint

- **CR1 Never invent a property name.** A property exists only if the pattern's spec page
  ([`../openappl/spec/`](../openappl/spec/all-patterns.md)) and the schema
  ([`openappl.json`](../openappl/spec/openappl-json.md)) have it; an unknown key is an error, not
  ignored. Find the pattern that expresses the need, or report the gap as an open item.
- **CR2 One value source per stored value.** Every required property gets its value on create from
  exactly one place: a data clause item, the session, a static join, a default or a sequence
  ([value sources](../procedures/blueprint-authoring/06-value-sources.md)).
- **CR3 Ownership comes from the session.** The owner property carries
  `sessionSettings.isOwnerField`; an owner is never written from a request value
  ([value sources](../procedures/blueprint-authoring/06-value-sources.md),
  [authorization](../openappl/compiler/06-authorization.md)).
- **CR4 Secrets are references.** A credential value is `"$ENV:NAME"` (the deployment holds it,
  recommended in a committed blueprint) or `"ENTER_CREDENTIAL"` with `"secret": true` (not provided
  yet); never a pasted key, never a realistic fake, never `ENTER_CREDENTIAL` on a value that is not a
  secret ([secrets](../openappl/guides/blueprint/secrets.md)).
- **CR5 Never a real password.** The seeded super-admin password is `"$ENV:<NAME>"` or a placeholder
  changed on first login; a `secret-literal` warning is a leak until the value is replaced
  ([secrets](../openappl/guides/blueprint/secrets.md), [review item 6](./review.md)).
- **CR6 MScript is one expression in a descriptor.** A value is `{ "js": "..." }` with a single
  expression; multi-statement logic is an inline IIFE or a library function
  ([MScript syntax](../openappl/guides/mscript/syntax.md)).
- **CR7 Do not declare the derived surface.** A high-level pattern (checkout, subscription,
  moderation, buckets, ...) lowers to APIs, routes, tables and topics the compiler adds; read what it
  adds and never author those elements again
  ([derived surface at a glance](../openappl/compiler/12-derived-surface.md#at-a-glance)).
- **CR8 Providers come first.** No service starts until every provider its design needs is in
  `projectSettings`; classify what is already there (absent, present and matching, present and
  diverging) and never write over a diverging one ([project settings](./project-settings.md)).
- **CR9 Modules are not services.** `bffService`, the notification wiring and `agentHub` have no
  completeness gate of their own; each one the design turns on gets a durable work item, and
  `dataViewName` is wired in the same pass as its DataView ([delivery](./delivery.md)).
- **CR10 Never hand-edit generated output.** The compiler owns the backend code; behaviour goes into
  the blueprint (a workflow action, a library function, an edge controller), never into compiled
  files ([contract](./contract.md), [changing a blueprint](./changing-a-blueprint.md)).

## Validating and finishing

- **CR11 Validate after every edit.** Run the structural validator after each element, fix every
  error at its path before the next element, and read every warning: fix it or say in the report why
  it stays ([validate](./validate.md)).
- **CR12 A semantic validator when there is one.** Run the semantic OpenAPPL validator the
  environment offers; without one, say so in the report and walk the review checklist over what you
  wrote ([review](./review.md)).
- **CR13 Coverage before done.** When `design/` exists, `spec-coverage` must pass: every document
  produced its artifact, or carries a recorded decline with its reason
  ([validate, coverage](./validate.md)).
- **CR14 Keep the warnings ledger.** After the last write of a delivery every warning code is fixed
  or has a recorded decision pinned to its count ([delivery, section 5](./delivery.md)).
- **CR15 Sweep with the validator, not with text search.** A defect class is found and closed by
  the validator's codes, never by grepping the blueprint ([delivery](./delivery.md)).
- **CR16 Route the fault.** A wrong result from a generated service is a blueprint fault (fix,
  validate, compile again), a deployment fault (env, keys, peers) or a compiler fault (report it
  with the exact error); a generated file is never patched ([changing a blueprint](./changing-a-blueprint.md)).
- **CR17 Report completely.** The report lists what was written, the warnings that remain and why,
  and every open item; a validation result is never claimed without the validator's real output
  ([loop and gate](../procedures/blueprint-authoring/09-loop-and-gate.md)).

## Working with the user and the lanes

- **CR18 Ask, never decide silently.** A product decision the inputs leave open goes to the user
  (roles, ownership, tenancy, required values, notifications); machinery stays out of the reply
  ([writer contract](../procedures/design/writer-contract.md), [interview](../procedures/interview.md)).
- **CR19 Never take a secret in the chat.** A pasted key or password is not repeated and not written
  anywhere; providers are named, credentials are set in the deployment
  ([secrets](../openappl/guides/blueprint/secrets.md)).
- **CR20 The design flow is recommended, not the standard.** OpenAPPL requires only the blueprint;
  start with the interview and the design documents, say so once, and skip them only on the user's
  explicit request, saying once that the blueprint is then weaker
  ([project lifecycle](../procedures/project-lifecycle.md)).
- **CR21 Size the work.** A fresh context per service; above about five services the lane method;
  a service whose spec is over about 40 KB or 30 APIs is two lanes; no single write above about 20k
  output tokens ([delivery, section 2](./delivery.md)).
- **CR22 Read the card, open the page once.** A card is read fully once; its pages are opened when a
  line you are about to apply needs its detail, each at most once per run, never all up front
  ([blueprint authoring card](../procedures/blueprint-authoring.md)).
