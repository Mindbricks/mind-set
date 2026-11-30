# AgentImageSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentImageSettings.md](./AgentImageSettings.md) · Ontology: [AgentImageSettings in Part 1](../ontology/AgentImageSettings.md)

Image generation parameters.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `size` | `String` | no | `"1024x1024"` |  | Output image dimensions. |
| `quality` | `AgentImageQuality` | no |  | `standard`, `hd` | Image quality level: 'standard' for faster/cheaper generation, 'hd' for higher detail. |
| `style` | `AgentImageStyle` | no |  | `natural`, `vivid` | Artistic style: 'natural' for realistic output, 'vivid' for hyper-real/dramatic output. |
| `count` | `Integer` | no | `1` |  | Number of images to generate per request. |

## Constraints

`INVALID_ENUM_VALUE`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
