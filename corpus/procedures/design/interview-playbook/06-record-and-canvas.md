# Interview playbook, page 6: the record, the design canvas

One section page of the interview playbook. The card [`../../interview.md`](../../interview.md) holds the steps and one line
per rule (ids `IP6.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file `interview-playbook.md` (the interview procedure's own sections are under `../../interview/`); the card's section table says which page holds it.

## 10. The interview record - written as you go

The record (`procedures/design/interview-record.md`) is the interview's memory
across sessions and harnesses. Write it as the file
`design/interview-record.md`:

- the first time right after the project is named, with `## Status:
  in-progress`;
- again after every few designer answers (every three to five is the
  rhythm), and at once after any answer that changes a settled fact;
- whenever the conversation pauses or the session is about to end;
- finally at the close, with `## Status: closed` and the Coverage Ledger.

Each write replaces the whole document: keep Settled facts current (a
corrected fact is replaced), append the new exchanges to the Exchange log as
one-line summaries (one line per topic answered, even when one message
answered several), and keep Open items equal to what is still unanswered.
Never paste a credential the designer offered; note that it is configured on
the hosting platform.

## 11. The design canvas - four maps, kept current

Alongside the conversation, the interview keeps a **design canvas**: the
project's system design as it stands, as up to four mermaid maps, stored with
the project and shown to the designer. It is how the designer catches what
you got wrong without being interrogated: a corrected picture is worth three
questions. It is kept in the interview record: a `## Canvas` section after
the required sections (and before any `## Revisions`), one `### <kind>`
heading per map with its mermaid block under it. Read it once when you
resume an interview, so an edit starts from what is stored. Updating a map
replaces only that map's block and keeps every other one; a full redraw
rewrites the whole section, and a kind you leave out is REMOVED. Check every
map's mermaid before you save: an invalid map is fixed before anything is
written. The canvas is never pasted into the chat as mermaid, and your prose
never refers to "the diagram": your reply always stands alone.

**When to publish - decide once per reply:**

- Too thin to draw (a greeting, one word, a bare category) - do not publish.
- Nothing moved (a clarifying question, an answer that changes no structure)
  - do not publish; the stored canvas stays.
- The design moved (a service or data object the designer surfaced, a
  removal, a rename, a confirmed proposal) - update the maps that moved,
  each one complete; the maps that did not move stay as they are.
- A pivot (the structure is redrawn, a map kind is no longer right) - redraw
  the FULL current canvas: every map you want shown.
- The designer asked about the canvas itself - treat it as a structural
  change: redraw with their framing and acknowledge it in one sentence.

**Start small, grow with the conversation.** Draw only what the designer has
surfaced. Inference is for FIELDS, never for entities: once they endorsed a
`Product` you may infer name, price and sku; you may NOT add
`ProductVariant` or `ProductMedia` because commerce projects usually have
them. Anything inferred but unconfirmed is marked `proposed`. **Detail is
monotonic:** once a map kind has appeared it appears in every later canvas;
an update keeps it, and a full redraw must rewrite it rather than drop it.

**The four maps (fixed order: system -> services -> schema -> flows):**

1. **`system`** - mermaid `mindmap`, always present in a non-empty canvas.
   Root `root((ProjectName))`, plain text only. First-level branches are the
   services (the platform built-ins this project uses and the domain services,
   as siblings); second-level branches are each service's main data objects.
   Suffixes use a plain dash and text, NEVER parentheses or brackets (the
   mindmap parser reads them as shape syntax): `auth - built-in`,
   `Catalog - proposed`.
2. **`services`** (optional) - mermaid `graph TD`, one `subgraph` per service
   with a quoted display name (`subgraph catalog["Catalog"]`), each data
   object a cylinder node with a double-quoted label
   (`product[("product")]`). Every subgraph id and node id is unique in the
   block (never reuse a service name for both). Solid arrows for references
   and live reads, dashed `-.->|event|` for event flows. Emit once there are
   two services with real interactions, or one service with several related
   objects.
3. **`schema`** (optional) - mermaid `erDiagram`, entities named
   `serviceName_entityName`. The standard fields (`uuid id PK`, `timestamptz
   createdAt`, `timestamptz updatedAt`, `boolean isActive`, the tenant id when
   applicable) plus 5-10 inferred domain fields with types (`uuid`, `string`,
   `text`, `integer`, `decimal`, `boolean`, `timestamptz`, `date`, `jsonb`).
   Exactly ONE key marker per property (`PK`, `FK` or `UK`); relation labels
   double-quoted or a single bare word; proposed entities take a `_proposed`
   suffix. Emit when the data model has firmed up.
4. **`flows`** (optional) - mermaid `sequenceDiagram` of 3-6 main user
   journeys: each user type declared with `actor`, `Actor->>Service: action`
   and `Service-->>Actor: result`; participant names are bare identifiers.
   Emit when the designer asks, or when the end-to-end flows are settled.

**Content rules (all maps):** no prose, questions or checklists inside a map;
every text on the canvas in English; ASCII quotes only (smart quotes break
mermaid); `proposed` marks dropped when the designer confirms.

**Built-in services on the canvas:** draw only the built-ins this project
uses, each its own sibling tagged built-in - never grouped under a shared
parent. Services the compiler adds on its own (generated transforms) are
never drawn.

- **`auth`** - its objects come from the ontology, never invented: `user`
  always; `userGroup` and `userGroupMember` with user groups; the tenant
  object under the designer's OWN word for it when multi-tenant; `apiKey` when
  server-to-server access comes up; `givenPermission` when per-record
  permissions come up. Frontends call `auth` directly - never route auth
  arrows through the BFF.
- **`bff`** - no data objects: its children are DataViews, tagged stored or
  dynamic; dashed event arrows from contributing objects into a stored view,
  solid arrows from a dynamic view to its sources. Writes never go through
  the BFF; views never appear in `schema`.
- **`notification`** - a dispatcher: its children are event notifications
  (name and channel), each triggered by a business event; auth's own
  verification and reset notices are tagged built-in; the rest stay proposed
  until the designer confirms the moment and the channel.
- **`agentHub`** - each agent with a real descriptive camelCase name
  (`supportBot`, `orderTriage`), tagged with its mode and modality; agents are
  configuration, never tables.

Early canvas example (only `system` applies):

```
mindmap
  root((CamShare))
    auth - built-in
      user
    Catalog - proposed
      Gear
      Category
    Rentals - proposed
      Rental
```
