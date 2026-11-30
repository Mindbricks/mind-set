# PipelineTemplate (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [PipelineTemplate.md](./PipelineTemplate.md) · Ontology: [PipelineTemplate in Part 1](../ontology/PipelineTemplate.md)

The asset to store a template for generating custom pipeline files.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `filename` | `String` | yes |  |  | The name of the pipeline file that will be generated like .gitlab-ci.yml |
| `template` | `Text` | yes |  |  | The ejs source code of the template that renders the pipeline file. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
