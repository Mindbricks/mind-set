# WhereClauseSettings (brief)

**Level:** `section` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [WhereClauseSettings.md](./WhereClauseSettings.md) · Ontology: [WhereClauseSettings in Part 1](../ontology/WhereClauseSettings.md)

Defines how records are filtered in a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `selectBy` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | A list of fields that must be matched exactly as part of the WHERE clause. |
| `fullWhereClause` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript query expression that overrides all default WHERE clause logic. |
| `additionalClauses` | [`ExtendedClause`](./ExtendedClause.brief.md)[] | no |  |  | A list of conditionally applied MScript query fragments. |
| `fuzzyDomainFilters` | [`FuzzyDomainFilter`](./FuzzyDomainFilter.brief.md)[] | no |  |  | Query-time fuzzy filters (FuzzyDomainFilter): each one classifies the distinct values of one property of the API's data object against a criterion |

## Constraints

`INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
