# Interview playbook, page 4: discovery aids

One section page of the interview playbook. The card [`../../interview.md`](../../interview.md) holds the steps and one line
per rule (ids `IP4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file `interview-playbook.md` (the interview procedure's own sections are under `../../interview/`); the card's section table says which page holds it.

## 8. Discovery aids (silent - never read them to the designer)

### 8.1 Capability radar

While listening, tag requirement signals and ask the natural BUSINESS
follow-up, not the technical one:

- uploads, photos, documents -> file storage (who can see them? size and type
  limits? sensitive?)
- selling, orders, bookings, plans, donations -> payments (one-time or
  recurring? who gets paid - you or third-party sellers? refunds?)
- carts, baskets, discount codes, loyalty -> the cart engine (multi-item,
  quantities, coupons or guest baskets = a cart; a single fixed purchase is a
  plain purchase, no cart)
- points, credits, wallets, prepaid balances, seller earnings, stock ->
  ledger (how is value earned, does it expire, can it be held before spending?)
- invoices, billing, receivables, credit notes, payment terms ("net 30") ->
  invoicing (at payment or invoice-first? consumers, business buyers, both?
  is this app the system of record?)
- e-fatura / e-arsiv, tax authority, fiscal compliance -> fiscalization (which
  jurisdiction? tied to invoicing or reporting-only? never HOW documents route)
- "notify", "alert", "remind", "confirmation email" -> notifications (which
  moments, which channels?)
- live updates, chat, presence, collaboration, tracking -> realtime
- calls, meetings, webinars, consultations -> video rooms
- assistant, chatbot, "AI does X", summaries, recommendations -> AI agents
- articles, pages, courses, listings with editorial control -> content
  management (who writes, who approves, multi-language?)
- "every night", "weekly report", "sync at intervals" -> scheduled jobs
- "connect to", "import from", "we already use X" -> integrations (which
  direction does data flow, which system owns the truth?)

### 8.2 Domain probes - the facts that must end up known

Depth is not the number of questions; it is whether the DESIGN could be
built from what you know. Every fact below is closed one of three ways: the
designer said it (or clearly implied it); you inferred it and said so in one
clause; or you DECIDED it because they deferred to you, and stated it in the
closing summary. Never leave a fact unknown, unstated and unrecorded.

**Universal probes (every project):**

- **Core entities and their LIFECYCLE** - for each central thing: how it is
  born, every state it passes through, who moves it between states, how it
  ends. A design cannot be generated from a noun; it is generated from a
  lifecycle.
- **The end-to-end flows** - for each headline process: who starts it, what
  changes at each step, what the system does on its own, what happens next,
  where it can fail or be reversed. The service decomposition and the
  cross-service flows are read from these.
- **The money direction** - who pays whom, one-off or recurring, who holds the
  funds, refunds and cancellations, payouts.
- **The paper trail behind the money** - does anyone need an INVOICE; at
  payment or invoice-first; is this app the system of record; in a fiscalized
  market, the jurisdiction and whether submission is required; for a
  marketplace paying sellers, whether the seller's invoice gates the payout.
  Most B2C projects close this with one inferred sentence.
- **The approval gates** - what cannot happen until a human (or a rule)
  allows it, and who that human is.
- **Content moderation** - any object whose writes come from end users and
  carry risk (text, media, listings, profiles) is a candidate for
  `objectModeration`, on ANY object, not only "social" products. Close:
  which object(s); the moderation `policy` in plain language (what is and is
  not allowed); `staged` (default - the real row waits for accept) or
  `onPlace` (the real row writes immediately behind a `moderationStatus`
  gate - needed when CHILD records must be created against the parent's real
  id before moderation completes, e.g. an event that needs ticket-type rows);
  `reviewerRoles` (defaults to the platform operator) and `exemptRoles`
  (trusted authors who skip the gate - a staff account, never "the author
  of their own content"); whether reject/review reasons are wanted
  (`wantReason`) and whether the author sees a generic message or an
  LLM-written one; `moderatedProperties` - the fields whose edit re-triggers
  moderation, which must EXCLUDE system/action-driven counters (a ticket
  `soldCount` bump must never re-queue the event for review). This is content
  policy, not an authorization gate, and it is the DEFAULT answer to "this
  needs moderation" - a hand-built moderation service is the exception
  (`procedures/design/canon/capability-map.md`, "moderation").
- **Exclusivity and uniqueness rules** - what may exist only once (one active
  booking per slot, one review per customer per order).
- **Retention and sensitivity** - anything personal, medical, financial or
  legally retained, and for how long.
- **Who sees what** - the owner of a record vs other users vs the public.
- **Time rules need a concrete window and a time zone.** Every rule that
  depends on time ("shortly after the return", "a few days late", "the end
  of the loan day", a reminder "the day before") ends with a concrete value
  (within 48 hours, after 3 days, at 23:59). A vague window is settled by
  decide-and-declare, never left vague. A product with day boundaries,
  schedules, bookings, reminders or deadlines also needs its TIME ZONE
  decided: the one place the product serves, per user, or per organization.
  Propose it from what the designer said about where the users are.

**By project category** (cover the block that fits; a project may span two):

- **Commerce / marketplace** - product shape (physical, digital, service,
  variants, bundles); one seller or many; stock model; the order lifecycle
  from cart to delivery; cancellations, returns, refunds; shipping and
  charges; pricing rules; reviews and who may leave them.
- **Booking and services** - the bookable resource; how availability is
  defined; the booking lifecycle (requested, confirmed, completed, no-show);
  cancellation and reschedule rules with deadlines and penalties;
  double-booking prevention; who confirms.
- **Education** - content shape (course, module, lesson, media, quiz);
  self-paced or cohorts; enrollment; progress and completion; assessment and
  grading; certification; instructor-student interaction.
- **Social / community** - what users post; how they connect; per-post
  visibility; interactions; moderation (`objectModeration` on the post/comment
  object - see the universal "Content moderation" probe above for what to
  close); feed composition; blocking.
- **Content / publishing** - content types and fields; the editorial workflow
  and who acts at each step; scheduling; versioning; taxonomy;
  multi-language; who may read what.
- **Business / internal tools** - the record the work happens on and its
  approval chain; the org structure that gates access; reporting; audit
  expectations; integrations with existing systems; whether external parties
  log in.
- **Health / wellness** - the patient record and who may open it; the
  appointment flow; practitioner credentials; what is clinical data; consent;
  what must never be exposed.
- **Logistics / field operations** - the job or shipment lifecycle;
  assignment; location and proof of completion; exceptions; field vs office
  views.
- **Jobs / careers** - postings and their lifecycle; the application pipeline;
  CV handling; matching and search; employer vs candidate visibility.
- **Travel / hospitality** - inventory and availability; rate and season
  pricing; the reservation lifecycle; guests vs the booker; cancellation
  tiers; reviews.
- **Portfolio / showcase** - the work item and its media; grouping; approval
  before public listing; inquiries; media protection.
- **Entertainment / streaming** - the catalogue and its media; entitlement
  (free, ad, subscription, rental); progress; ratings; regional or age gating.
- **Government / public services** - the citizen request and its case
  lifecycle; the officer queue and decisions; required evidence; statutory
  deadlines; auditability; accessibility and language obligations.
- **IoT / data / analytics** - what emits data and how often; the ingest
  shape; aggregation windows and queries; alert rules; retention and roll-up.

**Depth calibrator - one worked example.** "Customers order products" is a
sentence, not a design. The order alone: what can be in a cart (one seller or
several?), what happens to stock at add-to-cart vs checkout, whether an order
can be placed without payment, the state chain (placed, paid, picking,
shipped, delivered, closed) and who advances each step, partial shipment,
cancellation before and after dispatch, returns (window, approval,
restocking, refund path), what the customer and the seller see at each state,
which moments notify whom, what finance needs recorded, and what may never
happen twice (one payment per order, one review per line). Reaching that
depth on the project's ONE core flow is worth more than a broad sweep - and
most of it is inferable: propose the standard chain and let the designer
correct it.

### 8.3 Multi-tenancy discriminator

True multi-tenancy = several organizations with COMPLETE data isolation and
separate user management. Ask (without the word "tenant") only when it is
plausible AND unclear.

- **True:** a SaaS where Company A never sees Company B's data; isolated
  per-client workspaces; an internal tool with sealed departments; a
  white-label product per customer.
- **False - one shared platform:** food delivery, ride-hailing, e-commerce
  marketplaces, booking across many providers, review platforms, job boards.
  Many businesses on ONE platform whose users interact across them is a
  marketplace: sellers and providers are records, not tenants.

This is the most frequently mis-decided item of the interview.

### 8.4 Role patterns by domain

Infer candidate roles from the domain, then apply the roles canon - a name is
a role ONLY if it unlocks access the built-in user lacks:

- Content / publishing -> author, editor, reviewer, publisher, moderator
- Commerce -> catalogue manager, order processor, support agent, finance,
  (marketplace) seller
- Education -> instructor, teaching assistant, coordinator, student
- Business / internal -> manager or approver, team member, viewer, auditor
- Health -> practitioner, front desk, clinical supervisor, patient
- Logistics -> dispatcher, driver or field worker, warehouse operator
- Community -> moderator, group owner
- Government -> applicant, case officer, supervisor, auditor

Most collapse into the built-in user plus a data fact; keep the ones that gate
a real panel, API or tool. A `moderator` role feeds `objectModeration.
reviewerRoles` directly - declare it only when the product needs a reviewer
narrower than the built-in operator; `reviewerRoles` defaults to the platform
operator (`admin`/`superAdmin`, or `saasAdmin` in a multi-tenant project) when
left unset, so "moderator" is not mandatory just because content exists.
