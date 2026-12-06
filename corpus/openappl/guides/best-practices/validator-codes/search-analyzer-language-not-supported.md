---
title: SEARCH_ANALYZER_LANGUAGE_NOT_SUPPORTED
code: SEARCH_ANALYZER_LANGUAGE_NOT_SUPPORTED
severity: error
summary: a property sets a folding or turkish search analyzer on a service whose generation language does not define it in its indexes
---

# `SEARCH_ANALYZER_LANGUAGE_NOT_SUPPORTED`

Severity: **error**. A property sets a folding or turkish search analyzer on a service whose generation language does not define it in its indexes.

<!-- Emitted from: `src/patterns/custom/search-analyzer.ts`. Sample message: Property "title" sets indexSettings.searchAnalyzer "folding", which only nodejs services build into their Elasticsearch indexes for now -->

## What it means

`indexSettings.searchAnalyzer: folding` (or `turkish`) gives the property's analyzed `ftext` search
sub-field a custom analyzer (`mb_folding` / `mb_turkish`). A custom analyzer exists only in the
`analysis` settings of the index that uses it, and only the Node.js services add those settings when
they create an index today. Every language emits the same field mapping, so a service generated in
another language would name the analyzer in its mapping without defining it, and Elasticsearch would
refuse to create the index. The finding names the property, the analyzer value, the service and its
language.

It is raised only when the mapping really carries the analyzer: a String or Text property with
`fulltextSearch` on that is indexed in Elasticsearch. An analyzer on a property without the `ftext`
sub-field changes nothing, so that case is only the warning `SEARCH_ANALYZER_WITHOUT_FULLTEXT`, on
every language.

## How to fix

- Generate the service in Node.js.
- Or remove `searchAnalyzer`, or set it to `standard`. For accent-insensitive search on that service in
  the meantime, store a folded copy of the value in a second property and search that one.

## When it may stay

It may not: the service would fail to create the index for the object. The other languages gain the
analyzers through their port records; the error goes away for a language once its index creates add
the analysis settings.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
