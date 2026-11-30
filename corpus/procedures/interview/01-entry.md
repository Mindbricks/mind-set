# Interview, page 1: companion files, entry, where it runs

One section page of the interview procedure. The card [`../interview.md`](../interview.md) holds the steps and one line
per rule (ids `IV1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

This file is the PROCEDURE. It builds on three design-corpus files and does
not repeat them - read all three before the first question:

| File | What it gives you |
|---|---|
| `procedures/design/interview-playbook.md` | The CONTENT: conversation craft, naming, the delivery-shape question, decide-and-declare, scope guardrails, what the platform provides, the discovery aids, the items that must be known before closing, the canvas maps and their mermaid rules, the completion protocol. |
| `procedures/design/interview-record.md` | The SHAPE of the `interview-record` document: required sections, the status heading, the Exchange log, Open items, the Coverage Ledger and its line format. |
| `procedures/design/writer-contract.md` | The rules every design document follows (English, no secrets, markdown only), where a design document is saved (`design/<docName>.md`) and how it is revised. |

Below, "the playbook" is the first file and "the record shape" the second.
When this procedure and the playbook describe the same step, the playbook
says WHAT to ask and write, this procedure says WHEN and in which file.


## 1. When this procedure runs

Work the design state out from the working folder: look for
`design/interview-record.md` and the other design documents under `design/`,
and compare them with the document set of `procedures/design/pipeline.json`.
When the record exists, its Settled facts carry the delivery shape.

| The design state | What you do |
|---|---|
| No design document and no record in `design/` | A fresh interview: section 2, then the conversation. |
| `design/interview-record.md` present, `## Status: in-progress` | Resume it: section 6. |
| `design/interview-record.md` present, `## Status: closed`, no `design/project-description-report.md` yet | The interview is done. Do not reopen it; go to section 8 step 5 (the second approval). |
| A document of a later stage exists in `design/` (`project-description-report` or later) | The interview is over. Run the procedure for that stage; reopen the interview only when the designer asks to re-scope the product (section 6, "Reopening a closed interview"); a designer's answer or small correction to a settled decision is a revision of the closed record (section 6), never a reopen. |
| A `project-description-report` exists but no record (a project designed before the record existed) | Its interview finished. Do not start a new one unless the designer asks to re-scope. |

A working folder without a `design/` folder is a fresh project: create
`design/` and start with section 2.

**Another session may be interviewing.** If `design/interview-record.md`
changed recently and the change is not yours (an uncommitted change, or a
recent commit by someone else in the version control of the working folder),
another session may still be talking to the designer. Ask the designer before
writing anything.

## 2. Where it runs and how questions are asked

- **The main conversation, always.** The interview is a long-lived dialogue
  with the designer, and closing it is the designer's decision. It is never
  handed to a background worker or a separate agent; the record, the canvas,
  the name and the delivery shape are all written by the session that talks
  to the designer.
- **Enumerable questions** (yes/no confirmations, provider brands, storage
  tiers, feature pick-lists, the delivery shape, the traffic tier) use the
  harness's local question UI when it has one; otherwise ask them as plain
  text with numbered options. Mark the recommended option. Open-ended
  questions stay conversational. The harness adapter says how its question
  UI maps onto this.
- **Language.** Reply in the designer's language; everything you persist
  (the record, the canvas, the names) is in English.
- **Your prose stays a discovery meeting**: no talk about documents, tools,
  stages or this procedure (playbook, section 1 "The job"). That includes
  versions, record states and write results: never "the record is at
  v1.0.2", "saved", "closed with the ledger" (a real-CLI reply opened with
  the first, #5286); say what was agreed, in product terms. When the
  designer asks to design or to continue, the first reply is the welcome (or
  the resume recap), never a report on the working folder or the design
  state.
