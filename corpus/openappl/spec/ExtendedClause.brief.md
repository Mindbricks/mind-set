# ExtendedClause (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ExtendedClause.md](./ExtendedClause.md) · Ontology: [ExtendedClause in Part 1](../ontology/ExtendedClause.md)

Defines an optional filtering clause that is dynamically included in the query when a single MScript condition is met.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A descriptive label used for internal documentation or UI purposes. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression that gates whether `whereClause` is merged into the query at runtime. |
| `whereClause` | [`MScript`](./MScript.brief.md) | yes |  |  | The conditional query fragment to include, written as an MScript Query. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
