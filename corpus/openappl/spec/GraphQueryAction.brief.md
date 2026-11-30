# GraphQueryAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [GraphQueryAction.md](./GraphQueryAction.md) · Ontology: [GraphQueryAction in Part 1](../ontology/GraphQueryAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Runs a parameterized graph traversal and writes mapped records to the action context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the graphProvider to run against (must match a projectSettings.graphProvidersSettings.graphProviders[].name). |
| `query` | `String` | yes |  |  | Either a reference to a declared graph query (`named:<graphLayer.queries[].name>` or a bare query name) or an inline Cypher string. |
| `params` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression evaluating to the Cypher parameter object (e.g. `{ "js": "{ userId: this.session.userId, tenantId: this._tenantId }" }`). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
