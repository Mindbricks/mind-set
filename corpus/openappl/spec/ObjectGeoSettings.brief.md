# ObjectGeoSettings (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [ObjectGeoSettings.md](./ObjectGeoSettings.md) · Ontology: [ObjectGeoSettings in Part 1](../ontology/ObjectGeoSettings.md)

Design-time settings for the /geo REST surface a data object's geo-typed properties generate.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `visibilityFilter` | `Any` | no |  |  | A STATIC where object merged into the query of every geo route of this object (all four ops, on relational/PostGIS and MongoDB storage alike). |
| `selectProperties` | `String`[] | no |  |  | The columns the geo routes of this object answer with: a list of first-level property names of the owning data object. |

## Constraints

`GEO_SETTINGS_WITHOUT_GEO_PROPERTY`, `GEO_VISIBILITY_FILTER_ID_NOT_OBJECTID`, `GEO_VISIBILITY_FILTER_NOT_OBJECT`, `GEO_VISIBILITY_FILTER_VALUE_NOT_SCALAR`

Messages and fixes: the full page.
