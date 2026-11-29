# Blueprint authoring, section 3: Writing and editing the blueprint

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA3.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 3. Editing the blueprint and its semantics

**Import/bootstrap boundary.** Creation-stamped destination bootstrap values
are preserved by a narrow merge only when already present and not nulled.
A full auth/loginDefinition/userSettings/root replacement can remove them;
no server-side automatic preservation is promised. For a sanctioned import,
sanitize source credentials and use narrow merges, or an authorized private
destination-only preservation process with private
presence/agreement readback. Raw absence is unverified because defaults/env
can supply bootstrap. New private pair setup for a never-seeded destination
requires specific owner authorization; existing account recovery uses
supported administration, never reseeding. See `auth-blueprint.md` section 4.

The blueprint is the local file `blueprint.json`; you edit it directly.
Rules for every edit:

- **Edit at the JSON path, one concern at a time.** Read the subtree you
  are about to change, change only that subtree, and leave the rest of the
  file as it was. Never rewrite the whole file from memory.
- **Named items** (`services/x/businessLogic/createUser`,
  `services/x/dataObjects/Order`): when you write an item, write it
  complete. A partially written `properties` array or `actions` store LOSES
  the members you left out; a chapter you do not touch stays as it was.
- **Lists are complete sets.** A named-item chapter (`roleItems`,
  `businessLogic`, `properties`) and a plain-value array (`checkRoles`,
  `absoluteRoles`, tags) hold exactly what the file says. To ADD one member,
  keep every member already there; to REMOVE one, delete only that member.
  Read the array first, and read it back after the edit.
- **Seed rows** (`seedData`): a row's identity is `seedBasics.dataObject`
  plus the declared `seedBasics.matchBy` names and their seeded values. Two
  rows with the same identity are refused with `SEED_ROW_NOT_DISTINGUISHABLE`.
- **Deactivating** an activation block is an explicit `null`, never an
  omission (section 4, "Deactivating things").
- **Rename in place**; never simulate a rename with delete+recreate of a
  populated item, and update every reference to the old name in the same
  edit.
- **Validate after every non-trivial edit:** `mindset validate
  blueprint.json` (structural), then the semantic validation of an OpenAPPL
  validation tool or compiler when one is available. An edit that leaves an
  error is not done: clear every error at the path it names before calling
  the service done, and act on every warning.
- **Version control is the concurrency guard.** Keep the working folder
  under version control and commit between assets. When another writer
  changed the file, re-read the subtree, re-apply your change on the fresh
  state, and validate again.
