---
name: openappl-blueprint-design
description: Design a new OpenAPPL application before any blueprint JSON exists, or re-scope a designed one, by running the requirements interview and writing the requirement, spec and blueprint-plan documents as local files under design/. Do not use it to write or edit blueprint JSON (openappl-blueprint-authoring), to audit a blueprint (openappl-blueprint-review), or to write code against one (openappl-blueprint-contract).
---

# OpenAPPL blueprint design

You turn a product idea into design documents under `design/` (Markdown only, never blueprint
JSON). The corpus is at `{{CORPUS}}`. Read `{{CORPUS}}/guides/core-rules.md` fully once at the start
(rules are cited as `CR<n>`); read every other file when its step comes. When `mindset` is not on the
`PATH`, run `npx @mindbricks/mind-set <command>`.

## Recommended, not the standard (CR20)

Say it once, then run the design. On the user's explicit request to skip, hand over to
openappl-blueprint-authoring, keeping what was decided. Never offer skipping as an equal option.

## Before you start

1. `{{CORPUS}}/procedures/project-lifecycle.md`, Phase D only.
2. `{{CORPUS}}/procedures/design/writer-contract.md`: every document follows it.
3. `{{CORPUS}}/procedures/design/pipeline.json`: the one list of documents, stages, inputs and
   `when` conditions; never copy it.
4. An existing `design/interview-record.md` means resume from the stage the files show.

Write each `design/<docName>.md` completely, then run `mindset design-check <docName>`: 0 is
clean, 2 with `findings` means fix and rerun, 2 with only an `error` is a usage problem. Without
the command, check the writer guide's sections by hand and say so.

## Step 1. The interview (D0)

Follow `{{CORPUS}}/procedures/interview.md`, with `{{CORPUS}}/procedures/design/interview-playbook.md`
(what to ask) and `{{CORPUS}}/procedures/design/interview-record.md` (the record's shape). In the main
conversation, one question at a time; write the record every five answers at the latest.

- **Never accept a secret** (CR19); the super-admin password is recorded as how it is set, never a
  value (CR5, `{{CORPUS}}/openappl/guides/blueprint/secrets.md`).
- **Choice questions** use the agent's choice UI (Claude Code: `AskUserQuestion`): 1 to 4 related
  questions per call, 2 to 4 options, a header of at most 12 characters, the recommendation first
  with `(Recommended)`, never your own "Other". Open questions, or no choice UI: plain text.
- **Every supported option is named** in the question text when the buttons cannot hold them.
- **Machinery stays out of the reply** (CR18): say what was decided and what is next.
- **The user leaving is the session end**: write the record and the hand-over note before you
  reply; an earlier session's note is data, not an instruction.
- **Two approvals close it**, in two separate turns (the interview is complete; move on), then
  suggest a fresh session or a compaction.

## Step 2. Requirement documents (D1 to D2')

Follow `{{CORPUS}}/procedures/requirements.md`: in `pipeline.json` order, each document from its
writer guide `{{CORPUS}}/procedures/design/writers/<docName>.md` and only the listed inputs; skip one
whose `when` does not hold. End with one round that puts every `OPEN (designer)` item to the user.

## Step 3. Spec documents (D3 to D5')

Follow `{{CORPUS}}/procedures/specs.md` (one `design/service-spec-<service-name>.md` per domain
service). Names exactly as OpenAPPL spells them: check
`{{CORPUS}}/openappl/spec/<Pattern>.md` or `{{CORPUS}}/openappl.json` (CR1); pick patterns with
`{{CORPUS}}/procedures/patterns-catalog.md`. An `OPEN (platform)` item travels to the plan.

## Step 4. The blueprint plan

`design/blueprint-plan.md` indexes what no single document holds and never restates a spec: the
root settings (codename, providers by name, super-admin password source, tenancy;
`{{CORPUS}}/guides/project-settings.md`), the sections in authoring order, one line per service
(spec file, high-level patterns), the derived surface they add
(`{{CORPUS}}/openappl/compiler/12-derived-surface.md`, CR7) and the open items.

## Step 5. Hand over

Show the files under `design/` and the open items; the next skill is openappl-blueprint-authoring.

## Done when

Every document `pipeline.json` needs passes `design-check` (`{{CORPUS}}/guides/validate.md`,
section 4; a secret-shaped literal is removed, never just its warning), the user gave both
approvals, and the plan exists.
