# ListSearchFilter

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

**Ontology:** [ListSearchFilter in Part 1](../ontology/ListSearchFilter.md)

Searches one or more records from the main data object and uses the id array in the where clause of the list. The search is made in elastic search index and the result id array is appended to the where clause of the main query.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `hasSearchFilter` | `Boolean` | yes |  |  |  | A Boolean value to define if a search filter definition is active in the api or not |
| `condition` | [`MScript`](./MScript.md) | no |  |  | MScript kind `code` | An optional MScript which evaluates to a boolean that defines id the search filter will be used or not |
| `keyword` | [`MScript`](./MScript.md) | no |  |  | MScript kind `code` | An MScript expression whose result will be used as the key to match against the target object's searched properties. For example, `{ "js": "this.keyword" }`. |
| `searchProperties` | [`PropRefer`](./PropRefer.md)[] | no |  |  | names a [DataProperty](./DataProperty.md) from `currentObject` | The properties of the target object used for matching. |
| `fuzziness` | `SearchFuzziness` | no | `"AUTO"` | `AUTO`, `0`, `1`, `2` |  | The fuzziness of the Elasticsearch `match` / `multi_match` the search filter sends: how many single-character edits a keyword term may differ from an indexed term by. 'AUTO' (default) is Elasticsearch's length-based rule (0 edits for 1-2 characters, 1 for 3-5, 2 for longer terms) and emits exactly the query a search filter without this field sends. '0' turns typo tolerance off (exact tokens only, still through the property's analyzer), '1' and '2' allow at most that many edits for every term length. Fuzziness does not replace an analyzer: a keyword that differs by accents in several letters ('cicek' vs 'Çiçek') needs `indexSettings.searchAnalyzer: folding` (or 'turkish') on the searched property. |

## Constraints

Property rules:

- `hasSearchFilter` must be present. (`REQUIRED_FIELD_MISSING`)
- `fuzziness` must be one of the allowed values (compared case-insensitively). (`INVALID_ENUM_VALUE`)
- `searchProperties` must be a well-formed [`PropRefer`](./PropRefer.md) (a property of a data object). (`INVALID_PROP_REFER_FORMAT`)

Pattern rules:

| Code | Severity | Rule |
| --- | --- | --- |
| `PROPERTY_NOT_FOUND` | error | Property "…" not found in DataView "…". |
| `SEARCH_PROPERTY_NOT_FULLTEXT` | warning |  |
