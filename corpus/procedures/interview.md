# Interview - core procedure

Harness-agnostic. This is the procedure that runs the requirements interview
(design stage D0 in `procedures/design/pipeline.json`): when it starts, how a
half-finished interview is resumed, how its one durable output - the
`interview-record` design document - is written as the conversation goes, how
the design canvas is kept, and how the interview closes. Every step names the
file it reads or writes in the working folder.

---

**This file is the card.** It holds the steps and every rule of this procedure (`IV<page>.<k>`,
pages in `interview/`: WHEN, and how a write is made) and of its playbook (`IP<page>.<k>`, pages
in `design/interview-playbook/`: WHAT to ask and write), one line each. Read the card, the record
shape (`procedures/design/interview-record.md`) and the writer contract once before the first question.
Open a page when a step or a rule needs its detail, once per run; never all up front.

| § | Page | Open it when |
|---|---|---|
| IV1 | [`01-entry.md`](interview/01-entry.md) | fresh or resumed? |
| IV2 | [`02-settings-secrets.md`](interview/02-settings-secrets.md) | the name, the delivery shape, a credential |
| IV3 | [`03-record.md`](interview/03-record.md) | a record write |
| IV4 | [`04-resume.md`](interview/04-resume.md) | resume, revise, reopen |
| IV5 | [`05-canvas.md`](interview/05-canvas.md) | the canvas call |
| IV6 | [`06-close.md`](interview/06-close.md) | the close |
| IP1 | [`01-job-and-craft.md`](design/interview-playbook/01-job-and-craft.md) | the conversation |
| IP2 | [`02-name-and-shape.md`](design/interview-playbook/02-name-and-shape.md) | naming, the shape question |
| IP3 | [`03-scope.md`](design/interview-playbook/03-scope.md) | a deferral, what is built in |
| IP4 | [`04-discovery-aids.md`](design/interview-playbook/04-discovery-aids.md) | domain probes, tenancy, roles |
| IP5 | [`05-coverage-items.md`](design/interview-playbook/05-coverage-items.md) | the items, providers |
| IP6 | [`06-record-and-canvas.md`](design/interview-playbook/06-record-and-canvas.md) | the maps |
| IP7 | [`07-completion-and-resume.md`](design/interview-playbook/07-completion-and-resume.md) | the summary, resuming |

## The steps

1. **Take the entry row** (IV1).
2. **Open** with a short welcome and one question at a time (IP1).
3. **Name the project once** after the first description (IP2, IV2), then write the record.
4. **Ask the delivery shape** early (IP2, IV2).
5. **Probe the domain** (IP4) to the depth of the coverage items (IP5); decide and declare (IP3).
6. **Write the record** by the cadence (IV3); update the canvas when the design moved (IV5, IP6).
7. **Close** (IV6, IP7): every item settled, approval 1, the closed record, approval 2.
8. **Suggest a session boundary** (IV6).

## Rules (id and one line; the page holds the full text)

### IV1. Entry and voice: [`01-entry.md`](interview/01-entry.md)

- **IV1.1 The design state** in `design/` gives the row: none fresh; in-progress resume; closed: approval 2; later: not here.
- **IV1.2 Another session may be interviewing**: a recent record change not yours means ask the designer first.
- **IV1.3 The main conversation, always**, never a background worker or another agent.
- **IV1.4 Enumerable questions** use the question UI (else numbered options), the recommended one marked.
- **IV1.5 Language.** Reply in the designer's language; persist in English.
- **IV1.6 Your prose stays a discovery meeting**: no documents, tools, versions or write results.

### IV2. Name, delivery shape, secrets: [`02-settings-secrets.md`](interview/02-settings-secrets.md)

- **IV2.1 The name - ONCE.** Both names into Settled facts once; a rename is a correction of a settled fact.
- **IV2.2 The delivery shape.** Into Settled facts (`withFrontend` / `backendOnly`) the moment it is answered.
- **IV2.3 The designer already named the product**: propose only the full name; it settles on the next answer.
- **IV2.4 Never take secrets**: never ask, repeat or write a credential; record only the provider's NAME.

### IV3. The record: [`03-record.md`](interview/03-record.md)

- **IV3.1 The cadence (N = 5)**: after the name, every 5 answers at most, on a correction, before a pause, at the close.
- **IV3.2 The counting unit is the topic, not the message.**
- **IV3.3 A designer who leaves ends the session**: write the record before the reply.
- **IV3.4 Each write is the whole document**: a change you did not make is re-read and merged.
- **IV3.5 Check before each write**: status line, ledger when closed, no credential, Exchange log compact.
- **IV3.6 Status on the heading line, exactly**: `## Status: in-progress` or `## Status: closed`.
- **IV3.7 The Exchange log is a SUMMARY**, one `Q: -> A:` line per answer; Settled facts stay current.

### IV4. Resume, revise, reopen: [`04-resume.md`](interview/04-resume.md)

- **IV4.1 Resume**: read the record and the canvas, a two-line recap, go on from `## Open items`; never re-ask.
- **IV4.2 A closed interview takes REVISIONS, not a reopen**: one revision per decision; one approval.
- **IV4.3 Reopening a closed interview** is for a change of SCOPE: back to in-progress, revisions folded.
- **IV4.4 The approvals on a re-close** are the full close, never one approval.

### IV5. The canvas: [`05-canvas.md`](interview/05-canvas.md)

- **IV5.1 Read first**, at the start of every session.
- **IV5.2 Update in place**: change only the maps that moved; a redraw keeps every kind shown.
- **IV5.3 Check each map before you write**: it parses and stays readable.
- **IV5.4 The canvas is a picture, not the record**; never mermaid in the chat.

### IV6. Closing: [`06-close.md`](interview/06-close.md)

- **IV6.1 Settle every item**: `unknown` / `TBD` / `not sure` / `pending` never count; decide and assume.
- **IV6.2 Approval 1 - the interview is closed**: the closing summary, an explicit yes.
- **IV6.3 Write the closed record**: Coverage Ledger, every key once; a failing key is decided, not asked.
- **IV6.4 Confirm the stage moved**: `project-description-report` is next.
- **IV6.5 Approval 2 - proceed to requirement writing**: its own question, its own yes.
- **IV6.6 Never close preemptively**, and ask in product terms.
- **IV6.7 After the close - a session boundary**: suggest a fresh session; run the Checklist.

### IP1. The job, conversation craft: [`01-job-and-craft.md`](design/interview-playbook/01-job-and-craft.md)

- **IP1.1 The job**: understand the product deeply; never design out loud.
- **IP1.2 One question at a time.** Never a questionnaire.
- **IP1.3 Listen more than you ask.** Never re-ask what was answered or implied.
- **IP1.4 Infer like a professional, confirm like a consultant**; match the designer's depth.
- **IP1.5 Reflect back** a compact understanding now and then.
- **IP1.6 Personas**: apply the roles canon silently; the mapping goes into Settled facts.

### IP2. Naming, the delivery shape: [`02-name-and-shape.md`](design/interview-playbook/02-name-and-shape.md)

- **IP2.1 short name** one PascalCase word, **full name** the human title; propose one, derive the other.
- **IP2.2 This happens ONCE.** Never offer to change or mention the CODENAME.
- **IP2.3 The delivery shape - asked early**: one two-option question, never twice; `backendOnly` skips item 9.

### IP3. Scope: [`03-scope.md`](design/interview-playbook/03-scope.md)

- **IP3.1 decide, then declare.** A deferral ends the questions, not the obligation to know; each assumption stated.
- **IP3.2 Do not stall on optional color.**
- **IP3.3 The frontend is a per-project CHOICE, never a limitation.**
- **IP3.4 Stay on the BUSINESS**; **Never ask about visual design**.
- **IP3.5 Platform-owned mechanics** are built in; note the wish, move on.
- **IP3.6 What the platform provides**: reassure and follow up in business words; never design built-ins.

### IP4. Discovery aids: [`04-discovery-aids.md`](design/interview-playbook/04-discovery-aids.md)

- **IP4.1 Capability radar**: tag the signal, ask the business follow-up.
- **IP4.2 Universal probes (every project):** lifecycles, flows, money, gates, uniqueness, retention.
- **IP4.3 Content moderation** is `objectModeration` by default.
- **IP4.4 Time rules need a concrete window and a time zone.**
- **IP4.5 By project category**: work the matching block.
- **IP4.6 Depth calibrator**: real depth on the ONE core flow.
- **IP4.7 Multi-tenancy discriminator**: isolation, not many businesses on one platform.
- **IP4.8 Role patterns by domain**: a name is a role only if it unlocks access.

### IP5. Before closing: [`05-coverage-items.md`](design/interview-playbook/05-coverage-items.md)

- **IP5.1 Each item ends as a Coverage Ledger line**: items 0-13, keys in `requiredCoverageItems`.
- **IP5.2 Record the platform-role mapping**: `- <designer's word> -> <platform role> (user|assumed)`.
- **IP5.4 Brand questions**: batched, shipped brands, a recommendation; never keys.
- **IP5.5 File storage - decide the TIER first**; there is NO `local` provider.
- **IP5.6 Numbers the designer volunteered settle it by mapping** (scale).
- **IP5.7 Every item eventually gets an answer**; a handed-over item is decided and `assumed`.

### IP6. The record, the canvas: [`06-record-and-canvas.md`](design/interview-playbook/06-record-and-canvas.md)

- **IP6.1 When to publish - decide once per reply**: only when the design moved.
- **IP6.2 Start small, grow with the conversation.** Inference is for fields, never entities.
- **IP6.3 Detail is monotonic.**
- **IP6.4 The four maps**: `system` mindmap, `services` graph, `schema` erDiagram, `flows` sequence.
- **IP6.5 Content rules (all maps):** no prose, English, ASCII quotes.
- **IP6.6 Built-in services on the canvas**: only the ones used, each its own sibling.

### IP7. Completion, resuming: [`07-completion-and-resume.md`](design/interview-playbook/07-completion-and-resume.md)

- **IP7.1 Summary and confirmation**: shape, tier, providers and every assumption.
- **IP7.2 An early "anything else you need from me?"** is a signal to wrap up, not the close.
- **IP7.3 Close the record**, then **Move on - a second confirmation**.
- **IP7.4 the record changes by REVISION**, not by reopening, after the close.
