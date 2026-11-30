# McpbffSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [McpbffSettings.md](./McpbffSettings.md) · Ontology: [McpbffSettings in Part 1](../ontology/McpbffSettings.md)

Settings of the mcpbff system service (the project's native full-API assistant host). `chatSurfaces[]` lists the messaging surfaces the assistant is reachable over: one entry per channel provider, the same ChatSurfaceSettings shape an aiAgent uses.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `chatSurfaces` | [`ChatSurfaceSettings`](./ChatSurfaceSettings.brief.md)[] | no |  |  | The messaging surfaces of the mcpbff full-API assistant. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
