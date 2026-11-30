# VisitTracking (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [VisitTracking.md](./VisitTracking.md) · Ontology: [VisitTracking in Part 1](../ontology/VisitTracking.md)

Object-level visit storage (docs/ADR-object-visits-pattern.md section 2.1): WHERE the visits of this object go.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  | Turns visit tracking on for this object. |
| `history` | `Boolean` | no | `true` |  | Keep the raw event log `sys_<Obj>Visit`, one row per visit: the analytics and recommendation source, and the truth every counter can be rebuilt from. |
| `historyRetentionDays` | `Integer` | no |  |  | Raw history rows older than this many days are deleted by a generated retention cron, after rollup. |
| `actorState` | `Boolean` | no | `false` |  | Keep one row per (actor, object) in `sys_<Obj>VisitState` (first / last seen, first / last read, visit count): read receipts, seen, unread counts, new since |
| `counterProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | A host column of this object incremented once per COUNTED visit (see `visitSettings.countPolicy`). |
| `uniqueCounterProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | A host column incremented once per DISTINCT actor; it reads `actorState`, so it requires it. |
| `ownerReadMapping` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | Owner-row read flags for a SINGLE-recipient object (a mailbox message, a personal notification): the use case of the retired `setAsRead`, now a by-product |
| `anonymousVisits` | `Boolean` | no | `true` |  | Record visits that carry only an anonymous session key. |
| `publishVisitEvent` | `Boolean` | no | `false` |  | Publish `<obj>.visited` (the unified event envelope) after each counted visit. |
| `elasticLog` | `String` | no |  |  | Name of a declared ElasticLog every visit is also appended to: an optional downstream sink, the relational history stays the source of truth. |
| `eventStream` | `String` | no |  |  | Name of a declared EventStream every visit is also appended to, through a server-side ingest that stamps actor and tenant from the session (ADR section 6.4). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `VISIT_COUNTER_PROPERTY_NOT_NUMERIC`, `VISIT_OWNER_MAPPING_INVALID_PROPERTY`, `VISIT_OWNER_MAPPING_WITHOUT_OWNER`, `VISIT_SIGNAL_ON_AUTHZ_SURFACE`, `VISIT_TRACKING_LANE_NOT_IMPLEMENTED`, `VISIT_TRACKING_NOT_YET_EMITTED`, `VISIT_UNIQUE_COUNTER_REQUIRES_ACTOR_STATE`

Messages and fixes: the full page.
