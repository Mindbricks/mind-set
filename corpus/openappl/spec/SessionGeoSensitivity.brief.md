# SessionGeoSensitivity (brief)

**Level:** `section` · **Family:** [ProjectAuthentication](../ontology/families.md#projectauthentication)

Full page: [SessionGeoSensitivity.md](./SessionGeoSensitivity.md) · Ontology: [SessionGeoSensitivity in Part 1](../ontology/SessionGeoSensitivity.md)

Activates location-based session sensitivity.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `locationSensitivityIsActive` | `Boolean` | no | `false` |  | Enables or disables location-sensitivity enforcement. |
| `configuration` | [`SessionGeoSensitivityConfig`](./SessionGeoSensitivityConfig.brief.md) | no | `{…}` |  | The configuration object for the location-sensitivity rules. |

## Constraints

No rule beyond the property types is attributed to this pattern.
