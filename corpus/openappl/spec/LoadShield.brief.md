# LoadShield (brief)

**Level:** `chapter` · **Family:** [LoadShield](../ontology/families.md#loadshield) (domain `Service`)

Full page: [LoadShield.md](./LoadShield.md) · Ontology: [LoadShield in Part 1](../ontology/LoadShield.md)

The service's single in-process priority load shedder (docs/ADR-loadshield-priority-load-shedding.md) — an always-on guard for the WHOLE service against UNPLANNED overload, modeled on Uber's Cinnamon.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `shieldBasics` | [`LoadShieldBasics`](./LoadShieldBasics.brief.md) | yes |  |  | The shield's scalar identity + the ONLY tunable (LoadShieldBasics): name/codeName/description, `enabled` (default true) and the CoDel-style |
| `tiers` | [`LoadShieldTiers`](./LoadShieldTiers.brief.md) | no |  |  | Per-API/action shed-priority assignments (LoadShieldTiers): `assignments[]` of `{api, action?, tier}` with integer tier 0-5 (0 = never shed, 5 = first to shed). |
| `exemptions` | [`LoadShieldExemptions`](./LoadShieldExemptions.brief.md) | no |  |  | APIs that bypass the shield entirely (LoadShieldExemptions) — for the rare route that must never queue nor shed and cannot be expressed as tier 0. |

## Constraints

`REQUIRED_FIELD_MISSING`, `LOADSHIELD_DUPLICATE_ASSIGNMENT`, `LOADSHIELD_TARGET_UNKNOWN`

Messages and fixes: the full page.
