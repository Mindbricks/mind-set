# Interview, page 3: the interview record

One section page of the interview procedure. The card [`../interview.md`](../interview.md) holds the steps and one line
per rule (ids `IV3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 5. The interview record - written as you go

The record is the interview's only durable memory: the conversation itself
is lost when the session ends. Write it as the local file
`design/interview-record.md` (the shape from the record-shape file, markdown
only).

**When - the cadence (N = 5).**

1. The first write right after the name is settled, with `## Status:
   in-progress`.
2. Then after every **5 designer answers** at the latest (count every answer,
   including answers to choice questions; writing earlier is always fine).
   **The counting unit is the topic, not the message:** a message that
   settles three topics (say, sign-up, listing and reviews) counts as three
   answers and gets three Exchange-log lines, each marked `(volunteered)`
   when you had not asked it. Every harness then writes at the same points.
3. At once after an answer that corrects a settled fact.
4. Whenever the conversation pauses, the designer says they have to go, or
   the session is about to end or be compacted - before you reply.
   **A designer who leaves ends the session** ("I have to go", "continue
   tomorrow", "let's stop here"): write the record before the reply, with
   `## Open items` saying where the conversation stopped, even if the harness
   might keep the session alive. A turn that simply ends on your next
   question is not a pause: the record cadence covers it.
5. At the close, with `## Status: closed` and the Coverage Ledger (section 8).

**How - each write is the whole document.**

- Each write replaces the whole file `design/interview-record.md`. Re-read
  the file first when another session may have changed it since your last
  write (section 1); a change you did not make is merged, never overwritten
  (see "Check before each write" below).
- **Status on the heading line, exactly:** `## Status: in-progress` or
  `## Status: closed`. The design state (section 1) is read from that line;
  no bold, no value on a separate line, no other wording.
- **Settled facts** stay current: a corrected fact is REPLACED. **Open
  items** equal what is still unanswered (`- (none)` when nothing is).
- **The Exchange log is a SUMMARY**, never a transcript: one line per
  designer answer, `Q: <question> -> A: <gist of the answer>`, in order,
  appended to what the previous write had. Nothing that carries information
  is dropped (a later session must see why a fact was settled that way); a
  deferral is logged as such ("A: deferred to us -> assumed <decision>").
- An in-progress record needs no Coverage Ledger. Only a closed record is
  held to it (section 8).

**Check before each write.** Nothing checks the file for you, so check it
yourself:

- The `## Status: ...` heading line is present and names `in-progress` or
  `closed`.
- A closed record carries the complete Coverage Ledger (section 8 step 3).
- No credential-shaped string is in the text (section 4).
- The record stays readable in one pass: when it grows long, compress the
  Exchange log (fold older lines per topic into one line each); never
  compress the Settled facts.

When the file changed under you (another session wrote it after your last
read), re-read it and MERGE: keep every Settled fact and Exchange-log line of
the stored record, add yours after them; where the two disagree on a fact,
the designer's latest statement wins, and when you cannot tell which is
latest, ask the designer; recompute Open items; if the stored record is
`closed` and yours is not, stop and ask the designer whether to reopen. When
it keeps changing under you, stop writing and tell the designer another
session is writing the record.
