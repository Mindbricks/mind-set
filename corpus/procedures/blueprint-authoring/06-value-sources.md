# Blueprint authoring, section 6: Value sources

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA6.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 6. Value sources — one source per value

Every stored value has exactly one source; pick it at the PROPERTY level, not
per API:

- **Caller input** — a plain property, listed in `requestParameters[]` and
  `dataClauseItems[]`.
- **Session** — `sessionSettings: { sessionParam, isOwnerField? }`; pair with
  `loginRequired: true`. Never also list it in API arrays, and never write the
  per-API `{ name: 'ownerId', value: 'this.session.userId' }` idiom — the
  property-level activation already writes it; the per-API copy is dead code
  at best.
- **Related row** — `staticJoin` block; same omission rule.
- **Per-API forced/derived value** — an entry in that API's
  `dataClauseItems[]` (`'pending'`, `LIB.now()`, computed MScript). A forced
  literal must NOT have a matching request parameter — do not expose a field
  the server overrides. For caller-input-with-default use
  `this.x || '<default>'` so caller input wins when present.

**Two different `isRequired` gates.** The property's
`basicSettings.isRequired` is the DB NOT-NULL contract; a request
parameter's `isRequired` is the API-contract gate. They are independent:
a DB-required column whose parameter is optional MUST still get its value
from somewhere (a dataClause default, session, join) or the write fails at
the database. And the body validator runs BEFORE the dataClause is built —
so a required request parameter rejects the call with
`errMsg_<field>isRequired` before any `dataClauseItems` literal could fill
it. When a server-supplied value keeps 400-ing: REMOVE the request
parameter (the field leaves the API contract and the dataClause entry
becomes the source) — do not flip the property's `isRequired` off.

**Required in some rows only: `requirementCheck`.** A third gate, for a
column that must hold a value only while a condition holds (a `clinicId`
for the clinic roles): keep `isRequired: false` and set
`basicSettings.requirementCheck` to an MScript condition over
`this.<property>` of the same object. Every write path refuses an empty value
while it holds (`400 PROPERTY_REQUIRED_BY_CONDITION`), the built-in auth APIs
and bulk writes included, so it needs no per-API validation. The condition is
pure: no `session`, `LIB` or request; a rule about the caller is a validation
action of the API.

**Actor vs target FKs — the naming heuristic.** A NOT-NULL `ID` FK to
`auth:user` whose name is actor-shaped (`ownerId`, `createdByUserId`,
`senderUserId`, `reviewerUserId`, any `*ByUserId`) is almost always
session-injected — give it `sessionSettings: { sessionParam: "userId" }`
even when the spec is silent; omitting the block AND the dataClause entry
is the single most expensive recurring apply failure (nothing populates the
NOT-NULL column and the build/runtime rejects). A target-shaped FK
(`recipientUserId`, `assigneeUserId`, `targetUserId`) is the opposite:
caller-supplied, so a normal `requestParameters[]` + `dataClauseItems[]`
pair and NO session block.

Anti-patterns that always bite: flipping `isRequired: false` to silence a 400
(the validator was right — configure where the value comes from instead);
exposing a request parameter whose value a literal then silently overrides;
repeating a session-derived dataClause entry on every API instead of one
property-level activation; mixing two activation blocks on one property.

> Provenance note: the older Ada doc `property-sources.md` describes a
> `basicSettings.source` enum (`request`/`session`/`customData`/`joined`); the
> current explicit-mode vocabulary is block-presence as written here. When in
> doubt verify against `openappl/spec/PropertyBasicSettings.md`.
