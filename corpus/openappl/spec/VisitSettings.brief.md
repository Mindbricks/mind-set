# VisitSettings (brief)

**Level:** `subsection` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [VisitSettings.md](./VisitSettings.md) · Ontology: [VisitSettings in Part 1](../ontology/VisitSettings.md)

Api-level visit trigger (docs/ADR-object-visits-pattern.md section 2.2).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  | Makes this api a visit source. |
| `signal` | `VisitSignal` | no | `"access"` | `access`, `view`, `read`, `seen` | What a successful call records (VisitSignal): `access` (a served get, unconfirmed; the default), `view` and `read` (a get confirmed by the frontend), `seen` |
| `confirmation` | `VisitConfirmation` | no | `"none"` | `none`, `frontend` | How the visit becomes countable (VisitConfirmation): `none` (the default) counts it when the response is sent; `frontend` (slice V2) returns |
| `minVisibleSeconds` | `Integer` | no |  |  | Frontend confirmation: the visible dwell time, in seconds, the client measures (Page Visibility pauses the clock while the tab is hidden) before it confirms. |
| `minScrollPercent` | `Integer` | no |  |  | Frontend confirmation: an optional scroll-depth criterion, 0-100. |
| `confirmTtlSeconds` | `Integer` | no | `1800` |  | How long, in seconds, a pending visit can still be confirmed. |
| `countPolicy` | `VisitCountPolicy` | no | `"everyVisit"` | `everyVisit`, `oncePerSession`, `oncePerActor`, `oncePerActorPerWindow` | Which recorded visits are COUNTED (VisitCountPolicy): `everyVisit` (the default), `oncePerSession`, `oncePerActor`, `oncePerActorPerWindow`. |
| `countWindowSeconds` | `Integer` | no |  |  | The window, in seconds, of `countPolicy: oncePerActorPerWindow`. |
| `excludeRoles` | `String`[] | no |  |  | Roles whose calls never record a visit (admins, editors, support staff): their reads are not consumption. |
| `controllers` | `String`[] | no | `["rest"]` |  | The controller kinds whose calls record a visit. |
| `targetIdFrom` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript that yields the id of the visited object. |
| `context` | [`VisitContextField`](./VisitContextField.brief.md)[] | no |  |  | Analytic dimensions frozen on every history row at visit time. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`, `VISIT_CONFIRMATION_CRITERION_MISSING`, `VISIT_CONFIRMATION_ON_ACCESS`, `VISIT_CONFIRMATION_REQUIRES_GET`, `VISIT_CONFIRMATION_REQUIRES_HISTORY`, `VISIT_COUNT_POLICY_REQUIRES_HISTORY`, `VISIT_COUNT_WINDOW_MISSING`, `VISIT_SETTINGS_NOT_YET_EMITTED`, `VISIT_SIGNAL_CRUD_MISMATCH`, `VISIT_SIGNAL_WITHOUT_CONFIRMATION`, `VISIT_TARGET_ID_IGNORED`, `VISIT_TRACKING_NOT_DECLARED`

Messages and fixes: the full page.
