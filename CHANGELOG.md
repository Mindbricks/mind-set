# Changelog

The package follows semantic versioning. Each release names the OpenAPPL version of its
corpus (`openappl.version` in `package.json`).

## 0.3.0

- The corpus is OpenAPPL 1.106.0 (0.2.4 shipped 1.105.0): `mindset validate` accepts
  `relationSettings.dbForeignKey` (an opt-in database foreign key for a relation onto an object of
  the same service) and `userSettings.loginThrottle` (the password-login throttle), and the guides
  describe them.
- **The authoring procedure is a card.** `procedures/blueprint-authoring.md` is a short service-lane
  card (the lane steps and every rule as one line with an id `BA<section>.<k>`); the full text moved,
  unchanged, into nine section pages under `procedures/blueprint-authoring/` (`01-gather-context.md`
  to `09-loop-and-gate.md`). The authoring skill reads the card first and opens a section page
  only when a step or a rule needs it. Links to the old anchors resolve to the section pages.
- **The lane method is the default above about five services** (`guides/delivery.md` section 2,
  the authoring and review skills): a frozen pilot-wave brief, the BFF and notification services
  after the services, warm reviewers, a service over about 40 KB or 30 APIs split, no write above
  about 20k output tokens, a fresh repair agent per round, every brief fact citing the corpus.
- **What `this` holds, per API type and step** (`openappl/guides/business-apis/runtime-context.md`): the
  runtime-binding card, checked against the compiler's templates. It names `this.filter_<prop>`
  (and the `this.<prop>` alias where nothing else owns the name) for list filters, the loop
  scope, `this.callerTenantId` (the effective tenant of any call) and the parameter name versus
  its wire key; the passages that said otherwise are corrected.
- **One page per validator code** under `openappl/guides/best-practices/validator-codes/` (what it means,
  how to fix it, when it may stay), starting with the codes agents met most; the review and
  ledger guides link them.
- **Design writers** record the contracts the compiler enforces: the microservice definitions
  mark every event payload key `required` or `nullable (<when>)` and bind a nullable key as an
  optional consumer parameter; service and BFF specs pin the exact property subset of a view or
  aggregate, `id` included; the test plan names the APIs that MCP exposure leaves out.
- **`mindset doctor --compiler-version <x.y.z>`** reports the OpenAPPL version of the compiler
  you build with (else the one a Genesis client last wrote to `~/.mind-set/compiler.json`) and
  exits 1 when the corpus is older; `mindset uninstall` removes that file.
- The retired-property warning no longer fires on an empty value (`""`, null, `[]`, `{}`), which
  the guides call "not set".

## 0.2.4

- The corpus is OpenAPPL 1.105.0, the version the compiler runs since 2026-11-28 (0.2.3
  shipped 1.104.0): `mindset validate` accepts `LoginDefUserSettings.systemManagedUserProperties`,
  `ApiKafkaSettings.notFoundRedeliverSeconds`, `PropertyBasicSettings.sortByEnumOrder`,
  `ValidationAction.errorMessageScript` and `FetchObjectAction.notFoundMessage`, and the
  guides describe them.
- Guide pages catch up with behaviour the compiler already had: a list API with runtime
  filters reads `filters` from the body of its own route (`forcePOSTMethod` plus its own
  `routePath`; there is no `<route>/list` endpoint), the machine-only API rule
  `MACHINE_ROUTE_OPEN_TO_USERS` (business API overview and review guide section 5), the
  closed `MailAccount` key set, the agent hub inventory envelope (`data` + `paging`) and the
  rest of the confidential-agent rules (rows written before the flag, ownerless runs, replay,
  the validation codes).

## 0.2.3

- The corpus is OpenAPPL 1.104.0 (0.2.2 shipped 1.103.0): `mindset validate` accepts
  `PropertyBasicSettings.requirementCheck`, `authentication.builtInApiChecks` and
  `AgentChatSettings.confidential`, which the compiler already accepted.
- Conditional requiredness is documented where blueprint agents read: the property-types
  guide (`requirementCheck`), the users guide (rules on the built-in user APIs,
  `builtInApiChecks`), the blueprint-authoring and auth procedures, the auth-spec writer
  (a "required when" property and a built-in check are recorded, never left as a limit),
  the review guide (sections 4 and 9) and the authoring skill.

## 0.2.2

- The blueprint plan (`design/blueprint-plan.md`) is a short hand-over index: root and project
  settings, the authoring order, one line per service (its spec and patterns), the derived
  surface and the open items. It no longer restates the service specs, which stay the one
  source for a service.
- Blueprint authoring writes one service at a time from the plan and that service's spec,
  in a fresh context per service (a subagent or a new session) where the agent can give one.

## 0.2.1

- The design flow is stated for what it is: strongly recommended for the quality of the
  blueprint, not part of the OpenAPPL standard (which requires only the blueprint). The design
  skill says so once and starts the design; on an explicit request to skip it, it names the
  quality risk once and hands over to blueprint authoring, which then works from the request.
  The README says the same.
- The design skill names every supported option of a choice question in its text (every
  shipped provider brand, for example), not only the four the choice UI shows as buttons; the
  others are taken from the free-text answer.

## 0.2.0

- The command is `mindset`; `mind-set` still works as an alias (and keeps
  `npx @mindbricks/mind-set ...` working). Every message, skill and guide names `mindset`.
- `mindset design-check` reads a draft with CRLF line ends (written on Windows, or checked out
  there) exactly like an LF draft; before, a closed interview record read as an empty
  Coverage Ledger.

## 0.1.0 (on npm since 2026-11-21)

The npm release of 0.1.0 also carries everything below its first GitHub release:


- `mind-set design-check <docName>`: structural check of a design document (name, required
  sections, service roster and event table, interview Status and Coverage Ledger, test-plan
  target) against the corpus design pipeline. Exit 0 clean, 2 findings.
- `mind-set spec-coverage [<blueprint.json>]`: every design document produced its artifact in
  the blueprint, or carries a recorded decline (`--declare`). Exit 0 covered, 1 a gap.
- `validate`, `design-check` and `spec-coverage` warn about secret-shaped literals
  (`secret-literal`): a real password or key never belongs in a blueprint.
- The design, authoring and review skills run the two new checks and say what they cannot
  check; the authoring skill and the review checklist say how the super-admin password is
  set (`$ENV:<NAME>` or a placeholder changed on first login).

- New guides: project settings and providers, delivery discipline (the modules a delivery
  loses, whole-project checks, the spec-coverage gate, the warnings ledger), changing a
  delivered blueprint, secrets in a blueprint (`$ENV:NAME` and `ENTER_CREDENTIAL`), the
  service plan, and the rules the validator enforces.
- The contract guide gains the frontend rules (never mock, never call the BFF, never make a
  user type a tenant codename); the review checklist gains the whole-project checks and the
  shapes a compiler refuses to build.
- The corpus now has one guide page per action (with behaviour, limits and errors), the 19
  cookbook recipes and the provider behaviour rules (`guides/providers/`), and the ontology
  overview explains the six levels.
- `procedures/pitfalls.md` no longer ships sections 1 to 4, which described one compiler's
  running system rather than the language.
- The build refuses a vendor or product name anywhere in the package outside the pages that
  exist to name them.

### First GitHub release (2026-11-14)

Published as `@mindbricks/mind-set` (the command was `mind-set`).

- `mind-set install | update | uninstall | doctor` for Claude Code (`~/.claude/skills`) and
  Codex (`~/.agents/skills`).
- `mind-set validate`: structural check of a blueprint against `openappl.json`.
- Four skills: `openappl-blueprint-design`, `openappl-blueprint-authoring`,
  `openappl-blueprint-contract`, `openappl-blueprint-review`.
- The corpus: design and authoring procedures, the OpenAPPL specification (Parts 1 to 3),
  the `contract`, `review` and `validate` guides, the schema and three example blueprints.
