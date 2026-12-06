---
title: SLUG_SETTINGS_PROPERTY_CONFLICT
code: SLUG_SETTINGS_PROPERTY_CONFLICT
severity: error
summary: a slugSettings property cannot hold a minted write-once slug
---

# `SLUG_SETTINGS_PROPERTY_CONFLICT`

Severity: **error**. A slugSettings property cannot hold a minted write-once slug.

## What it means

The property that carries `slugSettings` cannot hold the slug the create api mints. A native slug
is a single, nullable String with no other value source, minted once at create and then frozen
(`allowUpdate: untilSet`, which the framework sets itself; an authored `allowUpdate: false` stays).
The finding names the reason:

- the type is not `String`, or the property is an array;
- the property is required (the create payload does not have to carry the slug, the minter fills it);
- the property is hashed, or declares a `defaultValue`;
- the property already takes its value from `sessionSettings`, `staticJoin` or `decisionSource`.

See [Slugs for data objects](../../cookbook/slugs-for-data-objects.md).

## How to fix

- Put `slugSettings` on its own property: `type: String`, `isRequired: false`, no default, no other
  value source.
- Keep the derived value you had in its own property and point `sourceFormula` at it.

## When it may stay

Never: the minted value would be refused, overwritten or never written.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
