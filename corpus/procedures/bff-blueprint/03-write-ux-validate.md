# BFF module authoring, page 3: write order, UX intent, validate and gate

One section page of the BFF module procedure. The card [`../bff-blueprint.md`](../bff-blueprint.md) holds the steps and one line
per rule (ids `BB3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 3. Write order (sharded)

Scaffold-then-fill: derive the view inventory from the spec first (views,
their aggregates, their stats — with the `lookups`→aggregate conversion
applied and duplicates collapsed), then author one view at a time. Before
each write: check the payload against the pattern pages; after each
write run `mindset validate blueprint.json` and resolve every error before moving on
(`blueprint-authoring.md` sections 3 and 9).

1. **Each DataView: ONE complete edit at the named-item path**
   `bffService/dataViews/<ViewName>`: `viewBasics` plus the FULL
   `aggregates` and `stats` chapters for that view in the same payload
   (named-item semantics: chapters you include are overwritten wholesale,
   chapters you omit survive — so send each view complete).
2. Per-aggregate / per-stat writes at
   `bffService/dataViews/<View>/aggregates/<Name>` (or `stats/<Name>`) are
   for the fix loop and change requests — never the primary build pattern.
3. **`bffService/serviceSettings/documentation`**: set
   `{ frontendDocument: "..." }` (section 4).

## 4. Document UX intent (`frontendDocument`)

The module's UX prose lives at
`bffService/serviceSettings/documentation/frontendDocument`; frontend
generation reads it when wiring DataView consumers into pages. Empty means
generic listings. Write 3-6 sentences covering: which views serve which
page surfaces (admin dashboard / public browse / user portal / detail
pages); expected cardinality (small reference list vs big paginated list);
which views are KPI tiles vs row-level data; cross-view drill-downs. Do not
write to `bffService` directly — module-level primitives do not exist; the
field lives in the `documentation` section.

## 5. Validate, build, gate

1. Validate the module (`mindset validate blueprint.json`, then an OpenAPPL
   validation tool or compiler when one is available) and drive `bffService` to zero errors.
2. The notifications module authoring starts only after
   the DataViews exist (its `dataViewName` references are checked against
   them).
3. **Machine completeness gate:** list the spec's inventory (every view;
   per view its aggregates split by cardinality and its stats) and diff it
   against the blueprint (`bffService/dataViews` in `blueprint.json`). Every
   spec item must exist; every extra must be
   intentional; every `lookups` conversion must be accounted for. Report
   the diff explicitly.
4. Report: views written (with aggregate/stat counts), join keys verified,
   validation status, spec deviations (including any lookup conversions
   and any views deliberately left dynamic), and which notification
   payload views the notifications task will bind to.
