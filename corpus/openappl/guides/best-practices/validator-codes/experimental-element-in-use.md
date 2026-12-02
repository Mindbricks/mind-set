---
title: EXPERIMENTAL_ELEMENT_IN_USE
code: EXPERIMENTAL_ELEMENT_IN_USE
severity: warning
summary: the blueprint uses an experimental pattern or property
---

# `EXPERIMENTAL_ELEMENT_IN_USE`

Severity: **warning**. The blueprint uses an experimental pattern or property.

<!-- Emitted from: the generated validators under `src/patterns/base/` (lines written by `build/experimentalValidation.ts` for every element the schema marks experimental). -->

## What it means

The path names a pattern instance, or a property that is set, which the schema marks as
**experimental**: a pre-release of a future stable element, added in a minor release with a note on
why it is experimental and what may still change. It may change or be removed before the next major
release, and it is outside OpenAPPL conformance: a compiler that does not support it refuses the
blueprint with `EXPERIMENTAL_NOT_SUPPORTED`. The warning's details carry the pattern, the property,
the schema version that added it (`since`) and the note. The current list is the
Experimental elements page of the specification (Part 2); the rule is in
[the compiler specification, section 1.5](../../../compiler/01-conformance-model.md#experimental-elements).

## How to fix

- Nothing is wrong with the blueprint: the element works on a compiler that supports it.
- To stay on the stable language, remove the element (an experimental property is unset by removing
  the key, setting it to `null` or, for a list, to `[]`), and use the stable form its page names.

## When it may stay

When the element is used on purpose, on a compiler that supports it, and the project accepts that the
element may change before the next major release. Use one only where the guide of the element says so.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
