# CustomGraphQuerySpec (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [CustomGraphQuerySpec.md](./CustomGraphQuerySpec.md) · Ontology: [CustomGraphQuerySpec in Part 1](../ontology/CustomGraphQuerySpec.md)

Spec for `custom` — the bring-your-own-Cypher escape hatch (docs/ADR-graph-database-layer.md §8b).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `cypher` | `Text` | yes |  |  | The parameterized Cypher template, using `$param` placeholders for its named parameters. |
| `params` | `String`[] | no |  |  | The names of the parameters the Cypher template expects (bound from the GraphQueryAction.params object at call time). |

## Constraints

`REQUIRED_FIELD_MISSING`, `CUSTOM_QUERY_PARAM_MISMATCH`, `CUSTOM_QUERY_PARAM_UNUSED`

Messages and fixes: the full page.
