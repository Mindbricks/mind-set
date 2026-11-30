# CleaningRule (brief)

**Level:** `subsection` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [CleaningRule.md](./CleaningRule.md) · Ontology: [CleaningRule in Part 1](../ontology/CleaningRule.md)

[P5b, defined-but-deferred] One built-in cleanup rule lowered into the Spark ETL transform (see the family's design record, §4.1).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Rule identifier. |
| `op` | `String` | no |  |  | The cleanup operation: `validate` \| `dedup` \| `normalize` \| `filter` \| `cast` \| `rename` \| `classify`. |
| `field` | `String` | no |  |  | The eventSchema field the rule operates on (for cast/rename/normalize/validate on a single column). |
| `expression` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript-backed predicate (validate/filter) or expression (normalize/cast/rename) over the event schema, which codegen compiles into a Spark SQL / DataFrame |
| `classify` | [`CleaningClassifySettings`](./CleaningClassifySettings.brief.md) | no |  |  | [op=classify] The judged-column declaration (CleaningClassifySettings): the target column, the decision provider and pinned model, the question, the threshold |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
