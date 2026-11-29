---
title: KAFKA_LIST_PAYLOAD_BINDS_AUTO_FILTER
code: KAFKA_LIST_PAYLOAD_BINDS_AUTO_FILTER
severity: warning
summary: a kafka-triggered list binds keys of the event record as its auto filters
---

# `KAFKA_LIST_PAYLOAD_BINDS_AUTO_FILTER`

Severity: **warning**. A kafka-triggered list binds keys of the event record as its auto filters.

## What it means

A `list` API with a kafka controller reads its auto filters (the properties with
`isFilterParameter: true`) from the event record, the same way a REST list reads them from the query
string. The records of the consumed topic carry keys named like those filters, so each event narrows
the list to the rows whose column equals the event's own value. A list meant to read other rows (the
siblings of a changed record, for example) answers an empty page, and nothing fails. The finding
names the keys and the producers that publish them. See
[Kafka controllers](../../business-apis/kafka-controllers.md) and
[List APIs](../../business-apis/list-api.md#per-property-filter-parameters).

## How to fix

- To scope the list by an event value on purpose, declare that value under
  `parameters.requestParameters`: it leaves the auto-filter set and filters only where your
  `whereClause` reads it.
- To list without the event's values, set `query.listOptions.queryFiltersActive` to `false`; the API
  then has no auto filters on any channel.

## When it may stay

When narrowing by every listed key is exactly what the list should do (the event names the rows to
list). A ledger line names the keys it relies on.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
