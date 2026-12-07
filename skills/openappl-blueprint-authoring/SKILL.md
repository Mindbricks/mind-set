---
name: openappl-blueprint-authoring
description: Write or change an OpenAPPL blueprint JSON file (project settings, authentication, services, data objects, properties, business APIs, workflows, library code) in small validated steps, or fix its validation errors. Do not use it for the requirements interview and design documents (openappl-blueprint-design), for an audit of a blueprint without editing it (openappl-blueprint-review), or for drafting contract-based client, test or extension code (openappl-blueprint-contract). Use authoring when applying that extension code to the blueprint JSON.
---

# OpenAPPL blueprint authoring

A blueprint is one JSON document rooted at `Project`, written as small validated edits. The corpus
is at `{{CORPUS}}`. Rules are cited by id (`CR<n>` from the core rules, `BA<s>.<k>` from the card);
a cited line is the whole rule. When `mindset` is not on the `PATH`, run
`npx @mindbricks/mind-set <command>`.

## Before the first edit

1. Read `{{CORPUS}}/guides/core-rules.md` fully, once.
2. Read the card `{{CORPUS}}/procedures/blueprint-authoring.md` fully. Its sections are pages in
   `{{CORPUS}}/procedures/blueprint-authoring/` (`01-gather-context.md` to `09-loop-and-gate.md`).
   Open a page when a step or a rule you are about to apply
   needs it, once per run; never read all of them up front.
3. Read `{{CORPUS}}/procedures/patterns-catalog.md` and `{{CORPUS}}/procedures/pitfalls.md`; read
   the guide of an architecture-first pattern before you design that part.
4. On demand, once each: `{{CORPUS}}/guides/project-settings.md` (settings, roles, tenancy,
   providers: CR8), `{{CORPUS}}/guides/delivery.md` (lanes: CR9, CR14, CR21),
   `{{CORPUS}}/guides/changing-a-blueprint.md` (a delivered blueprint),
   `{{CORPUS}}/openappl/guides/best-practices/validator-rules.md` (an expression or library body),
   `{{CORPUS}}/openappl/guides/blueprint/secrets.md` (a credential: CR4, CR5).
5. The procedure per part, next to the card: `auth-blueprint.md`, `bff-blueprint.md`,
   `notifications-blueprint.md`, `agent-hub-blueprint.md`, `howto-payment-flow.md` (payments),
   `howto-subscription.md` (plans), the other `howto-*.md`; a domain service uses the card.
6. Inputs: `design/blueprint-plan.md` and `design/service-spec-*.md`, else the user's request
   (CR18, CR20). Author in dependency order (CR21, `delivery.md` section 2).
7. A new project starts from the closest of `{{CORPUS}}/examples/` (`todo.json`, `blog.json`,
   `shop.json`).

## The loop, one element at a time

In the order of `blueprint-authoring/04-write-order.md`:

1. **Look it up.** Open `{{CORPUS}}/openappl/spec/<Pattern>.brief.md` for the pattern you write
   (names, types, required, defaults, allowed values, one sentence per property, the rule codes).
   Open the full `{{CORPUS}}/openappl/spec/<Pattern>.md` only when a property's behaviour is
   unclear or a validator code was answered. Schema: `{{CORPUS}}/openappl.json` (CR1).
2. **Write the smallest edit** at its JSON path (CR2, CR3, BA6.1 to BA6.6 in
   `blueprint-authoring/06-value-sources.md`). Write a property only when it differs from the
   brief's default or is presence-judged (BA4.10 in `blueprint-authoring/04-write-order.md`
   lists those keys); an omitted property means its default, an omitted section stays absent.
   New properties and plain crud APIs may use the shorthand forms (BA4.11, same file).
   A rule on a built-in auth user API is an `authentication.builtInApiChecks` entry, never a
   custom API of that name.
3. **Validate**: `mindset validate <blueprint-file>` (`{{CORPUS}}/guides/validate.md`, CR11). In a
   lane with per-service source files, the assembly script runs it and prints one line.
4. **Check the effect** in the **At a glance** table of
   `{{CORPUS}}/openappl/compiler/12-derived-surface.md` (CR7). Follow the row's section links when
   you need more detail.

## Finishing

The semantic validator, with `{{CORPUS}}/guides/review.md` (CR12); `mindset spec-coverage
<blueprint-file>` when `design/` exists (CR13); the warnings ledger (CR14, CR15).

## Done when

`mindset validate` has no error and no `secret-literal` warning, the semantic validator (if any)
no error, `spec-coverage` is OK with design documents, the completeness gate passes (BA9.6,
`blueprint-authoring/09-loop-and-gate.md`) and the report is complete (CR17, BA9.7).
