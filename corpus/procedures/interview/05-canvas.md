# Interview, page 5: the design canvas

One section page of the interview procedure. The card [`../interview.md`](../interview.md) holds the steps and one line
per rule (ids `IV5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 7. The design canvas - four maps, kept current

The session that runs the interview produces the design canvas and keeps it
updated: up to four mermaid maps - `system` (mindmap), `services`
(flowchart), `schema` (erDiagram), `flows` (sequenceDiagram) - kept in a
`## Canvas` section of `design/interview-record.md` (before any
`## Revisions`), each map in its own mermaid code block, where the designer
can open it and correct a picture instead of answering more questions. WHEN
to update and WHAT each map contains, with its mermaid rules, is the
playbook's section 11; this is where it goes.

- **Read first.** Read the `## Canvas` section at the start of the session
  (fresh or resumed), so an update starts from what is stored.
- **Update in place.** Change only the maps that moved and keep every other
  map unchanged; each kind appears at most once. Redraw the whole canvas only
  after a pivot, and then keep every kind already shown, because detail is
  monotonic (a map kind, once shown, stays).
- **Check each map before you write.** A map whose mermaid does not parse is
  fixed before the record is written; a map grown too large to read is
  shrunk, the largest first.
- **The canvas is a picture, not the record.** Every fact it shows is also
  in the record's Settled facts. Never paste mermaid into the chat and never
  refer to "the diagram" in your prose; your reply always stands alone.
