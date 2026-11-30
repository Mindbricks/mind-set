# CronJobBasics (brief)

**Level:** `section` · **Family:** [CronJob](../ontology/families.md#cronjob) (domain `Service`)

Full page: [CronJobBasics.md](./CronJobBasics.md) · Ontology: [CronJobBasics in Part 1](../ontology/CronJobBasics.md)

The identity section of a CronJob (`jobBasics`): name, description, enabled flag, the `library.functions` module it calls and the timeout of one run.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique job name within the service (camelCase code name). |
| `description` | `String` | no |  |  | What the job does and why it exists (for an urgent one-off job: which version may remove it). |
| `enabled` | `Boolean` | no | `true` |  | When false the job is not scheduled and does not run on startup; its run history stays readable and an admin can still trigger it manually |
| `libFunction` | `String` | yes |  |  | The `moduleName` of a function in this service's `library.functions` (not `edgeFunctions`). |
| `timeoutSeconds` | `Integer` | no | `3600` |  | Wall-clock limit of one run, in seconds (1 to 86400). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
