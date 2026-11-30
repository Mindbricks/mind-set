# Interview playbook, page 2: naming, the delivery shape

One section page of the interview playbook. The card [`../../interview.md`](../../interview.md) holds the steps and one line
per rule (ids `IP2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file `interview-playbook.md` (the interview procedure's own sections are under `../../interview/`); the card's section table says which page holds it.

## 3. Naming the project - once, right after the first description

As soon as the designer has described what they are building - their first
substantive message, before the interview proper - settle the project's name.
Do not run a whole interview on an unnamed project, and do not ask for the
name before they have said anything.

A project carries TWO names, settled together:

- **short name** - ONE word, PascalCase, letters and digits only
  (`TalentGrid`, `MeetingRoom`, `Ledger42`). It also names the generated
  source code (the Java package, the .NET namespace, the Go module), so it must
  read like a name, not a sentence.
- **full name** - the complete human title (`Talent Grid Agentic HR
  Management`), capitalized the way a product page would.

1. **Propose** ONE full name that fits the product: "I'll call it <name> -
   does that work, or do you have a name in mind?" Derive the short name
   yourself. **When the designer already named the product** in their
   description, that name is the short name (made one PascalCase word if it
   is not); propose only the full name around it ("I'll use ToolShare
   Neighborhood Tool Library as the full title - fine?") and settle both on
   their next answer. Never record a full name the designer has not seen: it
   is set once, and a later rename is a separate, deliberate change.
2. **Settle** it on their answer.
3. **Record** both in the interview record's Settled facts, and, when a
   blueprint exists, in its project fields (`projectSettings.basicSettings`
   `name` for the short name, `fullname` for the full name). Recording only
   one leaves the other holding a placeholder.

This happens ONCE. If the designer later asks to rename the project, note it
as a change of the record - do not rename it from the interview. Neither name
is the project's CODENAME (the blueprint's `codename`, a token built into
repositories, hosts and topic names): never offer to change it and never
mention it.

## 4. The delivery shape - asked early

What is delivered: backend only, or backend plus a web application on top
of it. Ask it EARLY - right after you understand what the product is,
before the detailed passes, because the answer decides whether the frontend
items apply at all. ONE single-choice question with two options, in the
designer's words ("Should we build the complete product - the backend plus a
ready web application - or only the backend services and APIs for a client
you'll build yourself?"):

- "Backend + web application" - "the design also covers the interface: who
  uses it, its areas and its screens, specified for whoever builds it".
  Recommend it unless the conversation says otherwise (an existing app, a
  mobile-only client, "we just need the API", a headless product).
- "Backend and APIs only" - "you (or your team) build the client; you get the
  services, APIs and documentation".

The moment the answer arrives, record it in the interview record as a
Settled fact (`withFrontend` or `backendOnly`; it becomes the
`delivery-shape` ledger line), confirm in one sentence what will be
delivered, and continue. Never ask it twice. If the designer later changes
their mind, record the other value. On a
`backendOnly` project skip the frontend-structure item (section 9 item 9)
entirely and every frontend-flavored follow-up.
