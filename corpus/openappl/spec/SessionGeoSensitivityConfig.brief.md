# SessionGeoSensitivityConfig (brief)

**Level:** `subsection` · **Family:** [ProjectAuthentication](../ontology/families.md#projectauthentication)

Full page: [SessionGeoSensitivityConfig.md](./SessionGeoSensitivityConfig.md) · Ontology: [SessionGeoSensitivityConfig in Part 1](../ontology/SessionGeoSensitivityConfig.md)

Defines how a location change is detected and what happens when it occurs.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enforcementMode` | `GeoEnforcementMode` | no | `"loginTime"` | `loginTime`, `perRequest`, `both` | When the rule is applied: 'loginTime' (resolve + compare once per login), 'perRequest' (re-check the live session's location on each authenticated request) |
| `trackBy` | `GeoTrackBy` | no | `"country"` | `country`, `region`, `city`, `ip` | The granularity of a 'location change': by 'country', 'region' (state/province, within a country), 'city', or 'ip' (the raw client IP — the runtime's ipChange |
| `onLocationChange` | `GeoLoginAction` | no | `"stepUpEmail"` | `stepUpEmail`, `stepUpMobile`, `forceRelogin`, `notify` | Login-time action when a login arrives from a new location: 'stepUpEmail' / 'stepUpMobile' (require a verification challenge before the session is issued) |
| `onSessionDrift` | `GeoDriftAction` | no | `"invalidateSession"` | `invalidateSession`, `notify` | Per-request action when a live session's request location drifts from where it was issued: 'invalidateSession' (drop the session, force a fresh login) |
| `graceWindowMinutes` | `Integer` | no | `0` |  | Grace period in minutes after a session is issued during which location changes are ignored (mobile networks can hop between cities/regions). 0 disables |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
