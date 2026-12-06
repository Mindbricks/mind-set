---
title: SLUG_SOURCE_INVALID
code: SLUG_SOURCE_INVALID
severity: error
summary: the sourceFormula of a slugSettings property is empty, unparsable or reads something other than the object columns
---

# `SLUG_SOURCE_INVALID`

Severity: **error**. The sourceFormula of a slugSettings property is empty, unparsable or reads something other than the object columns.

## What it means

`slugSettings.sourceFormula` is the MScript the slug is built from at create (for example
`this.title`). It is evaluated over the create payload of the same object, so it may read only the
object's own properties. The finding names the reason: the formula is empty, it does not parse as one
expression, it reads a name that is not a property of the object, or it reads the slug property
itself.

See [Slugs for data objects](../../cookbook/slugs-for-data-objects.md).

## How to fix

- Write one expression over the object's own properties: `this.title`, or
  `this.title + ' ' + this.edition`.
- A value that lives on another object is copied into a property of this one first (a create action
  or a `staticJoin` on another property), then read here.

## When it may stay

Never: the slug would be built from an undefined value and every record would get the fallback slug.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
