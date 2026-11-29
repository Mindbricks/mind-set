# Blueprint authoring, section 9: The authoring loop and the completeness gate

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA9.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 9. The authoring loop and the completeness gate

For each asset in the §4 order:

1. Draft the payload from the spec + ontology.
2. Apply it to `blueprint.json` as one edit at the asset's path.
3. Run `mindset validate blueprint.json`.
4. Fix every error it names, at the path it names, before moving on.

After the last asset:

5. The module gate: the semantic validation of an OpenAPPL validation tool
   or compiler, when one is available, over the module (`authentication` or
   `services/<name>`); drive to zero errors; judge warnings deliberately.
   A clean design verdict does not guarantee .NET translator gates emit.
   Keep portable `js` by default and use optional native sources
   deliberately (`guides/mscript/syntax.md`). Supported direct awaited
   Internal API forms from #6546 work on the current generator; do not
   prescribe blanket C# rewrites or warning suppression.
6. **Verify the mounted REST surface** before any build: work out each
   API's EFFECTIVE method+route from the blueprint (the route rules are in
   `openappl/compiler/05-business-apis.md`), then read the
   list itself for the things only a human eye catches: unintended
   calculator routes, single-record APIs that landed without a path
   parameter, a verb route that does not read like the rest. Fix via the
   API's `restSettings` before any build.

   **Check the list for route collisions too** (an OpenAPPL validation
   tool may report them; otherwise check by hand). Each collision has a
   `kind`, the two sides `a` and `b`, both routes, and `specificityOrdered`
   (whether the build's specificity sort decides between them). Treat `a`
   and `b` as a proven winner and loser only when this flag is true;
   otherwise read the ordering note:
   - `duplicate` — the same (METHOD, path) twice. `specificityOrdered: false`
     and no specificity-based winner: whichever registers first answers,
     leaving the later registration unreachable. Always a fix.
   - `static-under-param` — a static route sits under a sibling's `:param` at
     the same depth (`GET /standings/me` under `GET /standings/:userId`).
     With `specificityOrdered: true` the build's specificity sort registers
     the static route first, so it wins those URLs: that is the intended
     `/me`-style specialization, and a defect only if the parameter was meant
     to carry that value (a user really named "me"). With
     `specificityOrdered: false`, either the pair spans different routers
     and MOUNT order decides, or it is an authored edge pair whose declaration
     order decides. A static edge has no automatic priority over a parametric
     edge. Read the note and respell your route so it cannot be reached by the other.
   - `mutual-overlap` — each route covers URLs the other spells out; neither
     is more specific. Respell one.

   The pattern routers mount routes of their own (cart, bucket
   upload/download, payment start/refresh/callback, oauth, ...) with no
   BusinessApi behind them (`openappl/compiler/12-derived-surface.md` lists
   them); they are the pattern working, not a gap; never hand-author twins
   of them. An overlap between YOUR route and one of theirs is the
   `specificityOrdered: false` case above.
7. **Machine completeness gate:** list the spec's inventory (data objects,
   properties per object, APIs, optional components) and diff it against the
   blueprint (`services/<name>` in `blueprint.json`). Every
   spec item must exist in the blueprint; every extra must be intentional.
   Report the diff result explicitly — completeness is proven, not claimed.
8. Report: assets written, validation status, unresolved warnings, gaps
   deliberately left (with reasons), and any placeholder roles or
   cross-service dependencies the orchestration level must resolve.
