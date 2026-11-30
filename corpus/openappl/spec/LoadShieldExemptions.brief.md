# LoadShieldExemptions (brief)

**Level:** `section` · **Family:** [LoadShield](../ontology/families.md#loadshield) (domain `Service`)

Full page: [LoadShieldExemptions.md](./LoadShieldExemptions.md) · Ontology: [LoadShieldExemptions in Part 1](../ontology/LoadShieldExemptions.md)

Names APIs that bypass the load shield entirely.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apis` | `String`[] | no |  |  | Names of the APIs that bypass the shield entirely — each a `businessLogic[].basics.apiOptions.name` BusinessApi |

## Constraints

No rule beyond the property types is attributed to this pattern.
