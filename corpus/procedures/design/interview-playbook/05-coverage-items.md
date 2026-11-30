# Interview playbook, page 5: the items to settle before closing

One section page of the interview playbook. The card [`../../interview.md`](../../interview.md) holds the steps and one line
per rule (ids `IP5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file `interview-playbook.md` (the interview procedure's own sections are under `../../interview/`); the card's section table says which page holds it.

## 9. Information you must have before closing

Each item ends as a Coverage Ledger line in the closed record (the ledger key
is given in brackets; the keys are `requiredCoverageItems` in
`procedures/design/pipeline.json`, the line format is in
`procedures/design/interview-record.md`).

0. **What we deliver** [`delivery-shape`] - section 4.
1. **Project category and domain detail** [`domain`] - identify the kind of
   product, then work the matching domain-probe block (section 8.2) until its
   facts are known - asked, inferred, or decided and declared. This is where
   the interview spends most of its turns: the core entities and their
   LIFECYCLES, not just their names. Real depth on the ONE core flow matters
   more than a shallow sweep.
2. **Data to store and manage** [`data`] - the main kinds of information,
   what they contain in business terms, how they relate, retention and privacy
   sensitivities.
3. **Business rules and processes** [`rules-processes`, `end-to-end-flows`] -
   approval chains, state transitions, deadlines, penalties, calculations,
   exclusivity rules, the edge cases the designer cares about - PLUS the
   end-to-end walkthrough of every core process: who starts it, what changes at
   each step, what the system does on its own, what happens next, where it can
   fail or be reversed, how it ends. Walk it with the designer (propose the
   standard chain, let them correct it): a process that crosses several parts
   of the product is designed from this walkthrough and from nothing else. A
   named noun ("orders") is not a process.
4. **Integrations** [`integrations`] - external services and systems the
   backend talks to; `none` is a valid answer.
5. **Authentication** [`auth`] - infer first: admins, logins, roles, access
   levels, an admin panel or a CMS mean auth is needed - do not ask whether.
   Settle the registration model (public sign-up by default; for a closed,
   internal or B2B system ask whether accounts are admin-created or invited)
   and whether users are organized into groups.
6. **Multi-tenancy** [`tenancy`] - settle it against the discriminator
   (section 8.3). If isolation is plausible but unclear, ask near the end
   without the word "tenant" ("Would each company have its own completely
   private environment, invisible to the others?"). If it applies, capture the
   designer's word for these groups, whether groups sign themselves up, and
   whether roles are per organization or global.
7. **Custom roles** [`roles`] - only when auth is needed. Admin and user
   always exist; collect ADDITIONAL roles in the designer's terms, what each
   can and must not do, whether one person holds several. Infer from workflow
   language ("editors submit, managers approve") before asking; apply the
   roles canon.
   **Record the platform-role mapping.** For EVERY role or persona the
   designer named, write one Settled-facts line under the users-and-roles
   topic that maps it onto a platform role: the built-ins (`superAdmin`,
   `admin`, `user`; in a multi-tenant project `saasAdmin`, `tenantAdmin`,
   `tenantUser` and the rest of the tenant-level set, per
   `openappl/spec/RBACSettingsConfig.md`) or a custom role you keep.
   Shape: `- <designer's word> -> <platform role> (user|assumed)`, e.g.
   `- site owner -> saasAdmin (assumed)`. Tell the designer nothing about
   role names (section 2), but never leave the mapping out of the record:
   the requirement and spec writers must use it, and without it each one
   picks its own (a pilot's prd chose `superAdmin` for a role the interview
   had mapped to `saasAdmin`). The `roles` ledger line summarises it.
8. **Provider choices** [`providers`] - for every capability that maps to a
   provider family, settle the brand.
   - **Brand questions**, batched into one or two compact questions near the
     end, always with the supported options and a recommendation, only
     shipped brands (provider-shipped-state canon). **Never ask for API keys
     or secrets**: credentials are configured later on the hosting
     platform. Supported brands:
     - Email: sendgrid (recommended), smtp, resend, amazonses, mailgun,
       postmark (`amazonses` is email; `amazonsns` is SMS and push, never email)
     - SMS: twilio (recommended; netgsm for Turkey-focused), vonage, amazonsns
     - Push: firebase (recommended), onesignal, amazonsns
     - AI (only if the project uses AI): openai (recommended), anthropic,
       google, deepseek, xai, moonshot, azure-openai, bedrock, ollama
       (fal / elevenlabs / runway for media and audio generation). When the
       product hints that customers pay for or own their AI usage, also ask
       WHOSE key runs the calls: the product's own (recommended default),
       each user's own, each company's own (multi-tenant only), or each
       workspace's own (a team or company space users create and invite
       others into, where one user may belong to several: "should each
       workspace use the key its admins set, shared by its members?"), and
       for a customer key whether it is mandatory or an optional swap-in. For
       a workspace key also settle who may set it (the workspace's creator,
       its admins) and whether a workspace has a daily AI spending limit.
       Never ask for the key itself.
     - Payments: stripe (recommended), iyzico (Turkey), paypal, adyen, paddle,
       lemonsqueezy, mangopay (marketplaces). Brands differ in which flows
       they carry (marketplace payouts, subscriptions, partial refunds); when a
       requested flow conflicts with the chosen brand, ask it as its own
       question - "provider X does not support Y: switch provider, or run Y as
       a manual process?" - and record the decision.
     - Video (only for video rooms): livekit (recommended), daily, twilio,
       agora, zoom, and others
     - File storage - decide the TIER first, the brand second: minimal
       (avatar-scale, a few documents) -> stored in the database, no provider;
       medium (moderate volume, own infrastructure) -> the bucket the hosting
       platform provides, no provider; professional (high volume, durability,
       CDN) -> ask
       the brand: s3 (recommended), gcs, azure, r2 (egress-heavy),
       s3Compatible (bring your own S3-API store; needs an endpoint). There is
       NO `local` bucket provider. Avatars alone never trigger this question.
9. **Frontend structure, never styling** [`frontend-structure`] - ONLY on a
   `withFrontend` project (on `backendOnly` the ledger value is
   `not applicable - backend-only delivery`). One light pass near the end,
   enumerable parts batched: device priority (mobile-first, desktop-first,
   balanced - infer from the domain first), UI languages, who uses the
   interface daily and what each must see first, accessibility needs (only
   when the audience plausibly needs them). If the designer has no opinion,
   record sensible defaults.
10. **Expected traffic and scale** [`scale`] - an enumerable choice through
    the question interface, near the end, in product language (how many
    people, how much activity and data), recommending one: `low` (internal
    tool, tens to hundreds of users), `medium` (thousands, steady traffic),
    `high` (tens of thousands or more, spikes), `bigLoad` (massive event or
    data volume: analytics or IoT ingest, flash sales, telemetry). State the
    tier in the closing summary: the architecture is sized from it.
    **Numbers the designer volunteered settle it by mapping** ("200
    households now, a few thousand members later" is `medium`): do not ask
    the choice question on top of them (section 2, never re-ask), record the
    tier with the designer's numbers beside it, and state it in the closing
    summary, where a wrong mapping gets corrected.
11. **Reporting, dashboards and search** [`reporting-surface`] - what each
    kind of user needs to SEE: the lists they work from and what a row shows,
    the numbers and dashboards someone will ask for, what they search or
    filter by. An unstated reporting surface does not get built. Usually half
    implied by the functional passes - confirm and fill gaps, propose the
    obvious ones.
12. **Notification moments** [`notification-moments`] - which business
    moments notify whom, through which channel. Moments only, never delivery
    or templates; the platform's own account notices are automatic and never
    discussed. No opinion: propose the standard set for the domain.
13. **What "working" looks like** [`acceptance-expectations`] - for the main
    flows, what a successful run looks like and what must never be possible
    ("a renter can never book a camera that is already out", "a refund can
    only happen once"). Two or three sentences per core flow; inferring them
    from the rules is fine - say that you did.

Every item eventually gets an answer; a skipped one is re-asked naturally
later. Do not close with unresolved core items, and do not drag the interview
out once you have what you need. An item the designer handed to you is not
unresolved: decide it, declare it, record it `assumed`.
