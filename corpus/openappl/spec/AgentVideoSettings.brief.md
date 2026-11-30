# AgentVideoSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentVideoSettings.md](./AgentVideoSettings.md) · Ontology: [AgentVideoSettings in Part 1](../ontology/AgentVideoSettings.md)

Video generation parameters.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `duration` | `Integer` | no |  |  | Target video duration in seconds. |
| `aspectRatio` | `String` | no | `"16:9"` |  | Video aspect ratio. |
| `resolution` | `String` | no | `"720p"` |  | Video resolution. |

## Constraints

`VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
