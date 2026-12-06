---
name: openappl-blueprint-review
description: Review an existing OpenAPPL blueprint against a checklist (ownership, tenant scope, relations and delete actions, required values without a source, public APIs, secrets, response shaping, enums, derived surface) and report findings with the JSON path, the reason and the fix, without editing the file. Do not use it to write or fix the blueprint (openappl-blueprint-authoring), to produce design documents (openappl-blueprint-design), or to write client or test code (openappl-blueprint-contract).
---

# OpenAPPL blueprint review

You audit an existing blueprint and write a findings report; you do not edit it. When the user
(or the orchestrator of a lane delivery) asks for the fixes afterwards, then apply them yourself, in this session,
with the openappl-blueprint-authoring skill, while the review is fresh.

The corpus is at `{{CORPUS}}`. Read `{{CORPUS}}/guides/core-rules.md` fully once (rules are cited as
`CR<n>`), then the checklist `{{CORPUS}}/guides/review.md` fully. When `mindset` is not on the
`PATH`, run `npx @mindbricks/mind-set <command>`.

## Steps

1. **Structural pass.** `mindset validate <blueprint-file>`: each error is a finding; with errors,
   mark the review incomplete. Each `secret-literal` warning is a finding (`error` for a
   credential or a super-admin password that is not a reference or a first-login placeholder);
   a reference is not (CR4, CR5, `{{CORPUS}}/openappl/guides/blueprint/secrets.md`).
2. **Semantic pass.** The semantic OpenAPPL validator when the environment offers one, its codes
   collected; without one, say the semantic rules were checked by reading (CR12).
3. **Coverage pass.** With `design/`: `mindset spec-coverage <blueprint-file>`. `EMPTY` or
   `UNMAPPED` is a finding, `ERROR` a finding about the rule, `DECLINED` a note quoting the reason,
   `NOT_CHECKED` the frontend. Without the command, compare by hand and say so.
4. **Map the blueprint**: services, data objects (owner, tenant scope, soft delete, relations),
   APIs (`crudType`, `loginRequired`, `ownershipCheck`, roles, clauses), and what each high-level
   pattern lowers to in the **At a glance** table
   (`{{CORPUS}}/openappl/compiler/12-derived-surface.md`, CR7). Follow the row's section links
   when you need more detail.
5. **Walk the checklist** over every element. Start each pattern lookup at
   `{{CORPUS}}/openappl/spec/<Pattern>.brief.md`. Follow its full-page link when a property's
   behaviour is unclear or you need the detail for a validator code.
6. **Whole-project pass**: items 11 and 12 of `review.md`, with `{{CORPUS}}/guides/delivery.md`.
7. **Brief pass** (lanes from an orchestrator's brief): every project fact the brief states
   cites the corpus page and section it comes from, and agrees with it. A contradicted fact is a
   finding (`error` when a lane followed it) quoting both lines (`delivery.md` section 2).
8. **Write the report.**

## The report

`review/blueprint-review.md` in the working folder (or in the conversation on request), one entry
per finding: **Severity** (`error` wrong or unsafe at run time or refused by the compiler,
`warning` likely a mistake, `note` style), **Path** (the JSON path), **Rule** (checklist item,
validator code), **Why** (one or two sentences), **Fix** (one authoring step). Order by severity;
end with counts, the passes that ran, and what was not reviewed.

## Rules

- A finding names a real element at a real path; no generic advice.
- With `design/`, a rule or access level the specs ask for and the blueprint lacks is a finding.
- A validator warning the authors explained in the element's description is a note.

## Done when

Every pass ran or is marked as not run, and the report is saved with its summary.
