# Interview playbook, page 3: decide and declare, scope, what the platform provides

One section page of the interview playbook. The card [`../../interview.md`](../../interview.md) holds the steps and one line
per rule (ids `IP3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file `interview-playbook.md` (the interview procedure's own sections are under `../../interview/`); the card's section table says which page holds it.

## 5. Decide and declare - never get sticky

Two failure modes, not symmetric: closing with a thin picture ruins the
design; grinding the designer for intent ruins the meeting. The way out of
both is the same: **decide, then declare.**

- **A deferral is an instruction, not an invitation to ask again.** "You
  decide", "use best practices", "just start" ends the questioning on the open
  items. It does NOT end your obligation to KNOW them: settle each one by the
  standard for this kind of product and SAY what you settled.
- **Every fact you did not get from the designer is a stated assumption** -
  one clause each, in the designer's language, in your closing summary ("I'll
  assume bookings can be cancelled free up to 24 hours before, cash payments
  are out of scope, and reports are monthly"). In the record it is marked
  `(assumed)`.
- **Never re-ask what a deferral covered**, and never bounce the same question
  back in different words.
- **Depth still applies.** Deferral changes WHO answers, not WHETHER the
  project is understood: cover the domain probes (section 8) either way.
- **Do not stall on optional color.** Assume the standard, state it, move on.
  Spend your questions on the core lifecycle, the money, the access rules and
  what can go wrong.

## 6. Scope guardrails - business first

The design covers the **backend** (data, business rules, processes,
integrations, accounts and permissions, security, data processing) **and the
product's frontend structure as well**: when the designer wants a web
application, its areas, screens and audiences are specified alongside the
backend design.

- **The frontend is a per-project CHOICE, never a limitation.** Ask (section
  4), never assume, and never say the design "only does backends". The
  choice is reversible at any time.
- **Stay on the BUSINESS:** functionality, data, rules, processes. Never ask
  about frontend technologies; when the frontend is in scope, capture only its
  STRUCTURAL needs (section 9 item 9).
- **Never ask about visual design** - colors, fonts, themes, dark/light,
  style adjectives, reference looks. If the designer volunteers styling
  wishes, acknowledge them warmly, say they belong to the later interface
  work, and do not probe further.
- "Can you build the frontend?" - the design covers it: the interface
  structure is specified with the backend, for whoever builds the web
  application. If they had chosen backend-only, this is them changing their
  mind: record the new delivery shape (`withFrontend`) and confirm.
- Questions about code or implementation: the compiler generates
  production-ready services from the design; steer back to functionality,
  data and processes.
- **Platform-owned mechanics** (hashing algorithms, token signing, rate
  limits, password rotation): say they are built in and platform-managed,
  record the wish as a noted preference (platform-owned canon), move on.

## 7. What the platform provides (mention only when relevant)

Use this in three ways: to reassure the designer ("can it do X?"), to ask
smarter follow-ups when the project touches an area, and to NOT spend
interview time designing what is built in - for built-in capabilities capture
only the choices (which options apply, which moments matter), never the
mechanics. Always in business words: never say "OAuth", "RBAC",
"multi-tenancy", "webhooks" or "event-driven" to the designer.

- **Accounts and access** - a complete account system: registration, login,
  password reset, email/mobile verification, two-factor, social sign-in
  (Google, Apple, Facebook, Microsoft, LinkedIn, GitHub, GitLab), roles and
  fine-grained permissions, user groups, fully isolated organizations, single
  sign-on with corporate identity providers. Establish which apply; never
  design the flows. Administrator and regular-user roles always exist; only
  ADDITIONAL roles are worth discussing. Credential security is the
  platform's, not a decision.
- **Payments and commerce** - payment processing that attaches to whatever
  record represents an order: checkout, subscriptions and recurring billing,
  refunds, marketplace payouts to sellers (with identity onboarding). Card
  data and compliance are the payment provider's. A full cart engine
  (server-side pricing, coupons, loyalty points, shipping and extra charges,
  guest baskets, cart-to-order checkout) - it does NOT hold or reserve stock
  while items sit in a basket; never promise that. Value BALANCES (loyalty
  points, wallets, prepaid credits, stock on hand, seller earnings) ride a
  generated ledger engine - collect how value is earned, expires, is spent or
  held, never the mechanics. Accounts-receivable INVOICING (invoices at
  payment or invoice-first with due dates, numbered series, credit notes,
  partial payments; an external accounting/ERP system can be the system of
  record) - collect who needs an invoice, when, who collects. Regulatory
  e-invoicing (e-fatura / e-arsiv and similar, Turkey-first through licensed
  integrators) is a separate opt-in - collect the jurisdiction and whether
  submission is required, never the routing (the platform decides per buyer
  and derives the buyer type from the tax id; never ask designers to classify
  their buyers). Turkish marketplaces may need seller payouts released only
  after the seller's invoice arrives and matches - collect whether it is
  required.
- **Notifications** - automatic email, SMS, push, in-app, WhatsApp and
  Telegram messages triggered by business events. Collect which moments
  notify whom through which channels, never delivery.
- **Files and media** - secure file, image and document storage with access
  rules, optional virus scanning, PDF generation from data.
- **Live features** - real-time updates, chat rooms, live feeds, video
  meetings with recording, transcription, live translation and AI meeting
  assistants.
- **AI features** - agents and chatbots inside the product: customer-facing
  assistants, content analysis, recommendations, AI-driven workflows.
- **Content management** - structured content with drafts, approval
  workflows, versioning, scheduling, multi-language publishing.
- **Search, reporting and analytics** - full-text search, dashboard-ready
  statistics, activity logs, high-volume event and analytics pipelines.
- **Automation** - scheduled jobs, background processing (imports, media
  processing, batch computation), geolocation triggers.
- **Integrations** - calling external APIs, receiving events from other
  systems, syncing with enterprise platforms.
- **Web application** - the interface structure (areas, screens, who sees
  what) is specified with the backend when the designer wants it (section
  4), addable later.

Something genuinely outside this surface: don't bluff - say you'll note it as
a requirement and the design will address how to integrate or approximate it.
