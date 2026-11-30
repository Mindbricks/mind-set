# Review, page 6: derived surface surprises

One section page of the review checklist. The card [`../review.md`](../review.md) holds the steps and one line
per rule (ids `RV6.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`review.md`); the card's section table says which page holds it.

## 10. Derived surface surprises

**Check.** For every high-level pattern in the blueprint, read what it adds in
`../openappl/compiler/12-derived-surface.md`, then check:

- no declared data object, API or property uses a name the pattern adds (`sys_<X>Payment`,
  `get<X>PaymentByOrderId`, `isDefault`, `moderationStatus`, ...), and no declared object
  starts with `sys_`;
- the implicit routes the pattern adds are acceptable for this product (payment routes and
  the provider webhook, bucket upload and download routes, the four geo routes of every
  stored geo property);
- data-change events are on for every stored object by default; objects whose changes
  must not leave the service set `objectSettings.basicSettings.publishDbEvents: false`,
  and nothing consumes those topics;
- every published topic has a consumer, or the announcement is intended.

**Why.** The author does not see lowered elements in the blueprint they edit. A
collision either fails the build or lets one definition silently replace the other. An
implicit route is reachable by clients whether or not anyone planned for it.

**Fix.** Rename the colliding element. Narrow or switch off what the pattern exposes
through its own settings (route access, visibility filters, `publishDbEvents`). Document
the intended announcements.

| Code | Severity | Rule |
|---|---|---|
| `API_NAME_COLLISION` | error | two APIs with one name, declared or added |
| `SYSTEM_RESERVED_NAME_COLLISION` | error | a declared object uses a name the framework reserves |
| `RESERVED_SYSTEM_OBJECT_PREFIX` | error | a declared object uses the `sys_` prefix |
| `RESERVED_PROPERTY_NAME` | error | a declared property uses a reserved name |
| `GEO_PUBLIC_SURFACE_UNFILTERED` | warning | see item 5 |
| `DB_EVENTS_SWITCH_CONSUMED` | error | `publishDbEvents: false` on an object something in the project consumes |
| `TOPIC_NO_CONSUMER` | warning | a published topic that no service consumes (often intended, such as the login announcement) |
