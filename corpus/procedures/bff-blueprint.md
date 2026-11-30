# BFF module authoring — core procedure

Harness-agnostic. Every step names the blueprint path it reads or edits. Extracted
from the Ada corpus (#4400); provenance and translation notes in
`../README.md`. Companion to `blueprint-authoring.md` — its tool semantics
(section 3), authoring loop (section 9), MScript descriptor rule, and
result discipline apply here unchanged. This guide covers only what is
DIFFERENT about the BFF module.

**Task shape.** You are given the project's `bff-spec` (the design document
`design/bff-spec.md`, written in the design phase) and the current blueprint state. You
author the `bffService` module against the LIVE domain services, validate
it clean, and prove completeness against the spec.

**Lifecycle position: Phase 4, FIRST platform module**
(`project-lifecycle.md`). BFF is authored and built BEFORE the
notifications wiring — notification payload views reference DataView
shapes. Gated by `hasBff` in `project-basic-setup`. Unlike the old
parallel-apply regime, the domain services are already written and built
when this task runs: verify everything against the live blueprint, not
against plan documents.

**Grandparent-filter recipe (verified live).** When a stat must filter on a
field one hop PAST the stat's child (e.g. sum order lines only for PAID
orders: product -> orderItem -> order.status), declare a small HELPER VIEW
(orderItem + its parent order as a `oneToMany: false` aggregate) and use
THAT VIEW as the stat's `childObject` — views are legal stat sources — with
the filter reading the aggregated parent (`this.parentOrder && ...`).

---

**This file is the card.** It holds the steps and every rule as an id (`BB<page>.<k>`) and one
line; the full text is in the pages of `bff-blueprint/` next to this file. Read the card once;
open a page when a step or a rule needs its detail, once per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-what-it-is.md`](bff-blueprint/01-what-it-is.md) | consumers, stored vs dynamic, module paths, `lookups` |
| 2 | [`02-composition.md`](bff-blueprint/02-composition.md) | you write aggregates, stats, script slots, join keys |
| 3 | [`03-write-ux-validate.md`](bff-blueprint/03-write-ux-validate.md) | write order, `frontendDocument`, the gate |

## The steps

1. **Derive the view inventory** from `bff-spec` (page 1): `lookups` converted, duplicates collapsed.
2. **Verify every join key** against the live object (page 2).
3. **Write each view in one complete edit**, then the documentation (page 3).
4. **Validate, build `bff`, run the completeness gate and report** (page 3).

## Rules (id and one line; the page holds the full text)

### 1. What the BFF is: [`01-what-it-is.md`](bff-blueprint/01-what-it-is.md)

- **BB1.1 configuration-only service**: DataViews only; consumers are services, notifications, custom code.
- **BB1.2 `LIB.dataViews`** reads pass `{ session: this.session }` for a caller; bare is a SYSTEM read.
- **BB1.3 Stored or dynamic — both are consumable**: stored for hot lists, dynamic for liveness reads.
- **BB1.4 A dynamic view pays its joins on every read**: keep lists paged (`UNPAGED_DATAVIEW_UNSUPPORTED`).
- **BB1.5 No gap-fill views.** Only what `bff-spec` lists; a wrong listed view is fixed and recorded.
- **BB1.6 Structural map**: `bffService` at the root, views under `dataViews/<ViewName>`.
- **BB1.7 The deprecated `lookups[]` chapter — REJECTED**: a single record is `oneToMany: false`.

### 2. Composition: [`02-composition.md`](bff-blueprint/02-composition.md)

- **BB2.1 Aggregates** cover both cardinalities; no `mainObject` on an aggregate.
- **BB2.2 Stats** are bucketed: `parentKey`, `childKey`, `select`, `aggList[]`.
- **BB2.3 MScript slots** bind the record to `this`; there is no `parent` binding.
- **BB2.4 Join-key accuracy is critical.** Read the object sub-path, never the whole service.

### 3. Write, UX, gate: [`03-write-ux-validate.md`](bff-blueprint/03-write-ux-validate.md)

- **BB3.1 Scaffold-then-fill**: the inventory first, then one view per write.
- **BB3.2 Each DataView** in one write with its FULL `aggregates` and `stats`; per-item writes only for fixes.
- **BB3.3 `frontendDocument`** 3-6 sentences in `documentation`, never on `bffService` itself.
- **BB3.4 Machine completeness gate**: every view, aggregate and stat; every `lookups` conversion counted.
- **BB3.5 Report** views, keys verified, deviations, the payload views notifications bind to.
