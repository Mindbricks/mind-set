# ListSearchFilter (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListSearchFilter.md](./ListSearchFilter.md) · Ontology: [ListSearchFilter in Part 1](../ontology/ListSearchFilter.md)

Searches one or more records from the main data object and uses the id array in the where clause of the list.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasSearchFilter` | `Boolean` | yes |  |  | A Boolean value to define if a search filter definition is active in the api or not |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript which evaluates to a boolean that defines id the search filter will be used or not |
| `keyword` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression whose result will be used as the key to match against the target object's searched properties. |
| `searchProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | The properties of the target object used for matching. |
| `fuzziness` | `SearchFuzziness` | no | `"AUTO"` | `AUTO`, `0`, `1`, `2` | The fuzziness of the Elasticsearch `match` / `multi_match` the search filter sends: how many single-character edits a keyword term may differ from an indexed |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`, `PROPERTY_NOT_FOUND`, `SEARCH_PROPERTY_NOT_FULLTEXT`

Messages and fixes: the full page.
