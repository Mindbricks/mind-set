# SeedData (brief)

**Level:** `chapter` · **Family:** [SeedData](../ontology/families.md#seeddata) (domain `Service`)

Full page: [SeedData.md](./SeedData.md) · Ontology: [SeedData in Part 1](../ontology/SeedData.md)

A declarative seed-data record upserted into one of the service's DataObjects at service startup, after migrations run and after the kafka producer is wired.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `seedBasics` | [`SeedDataBasics`](./SeedDataBasics.brief.md) | yes |  |  | Target DataObject, the matchBy idempotency key, and the insert-only value names. |
| `values` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | The record to write, as a list of property → MScript value items. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
