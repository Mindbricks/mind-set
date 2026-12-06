---
title: ABAC_DEFINITION_GATES_NOTHING
code: ABAC_DEFINITION_GATES_NOTHING
severity: warning
summary: an ABAC definition lists no permission of its own, so its whereClause is never emitted
---

# `ABAC_DEFINITION_GATES_NOTHING`

Severity: **warning**. An ABAC definition lists no permission of its own, so its whereClause is never emitted.

## What it means

The generated permission manager keeps one ABAC condition per permission: when several
`abacDefinitions` list the same permission, the **last** definition that names it wins. A definition
gates nothing when either:

- its `permissions` list names no permission at all, or
- every permission it lists is also listed by a later definition (the warning names them in
  `shadowedBy`).

Such a definition validates, but the generated service never emits its `whereClause`, so the condition
you wrote is never applied to any read or write.

## How to fix

- Add to its `permissions` a permission that no later definition lists.
- Or merge its condition into the later definition that names the same permissions, and remove this
  definition.

The warning clears as soon as the definition owns at least one permission (the `permissions` field of
this definition).

## When it may stay

Only while you are editing the definitions and know the condition is not meant to apply yet. A
definition that gates nothing never restricts data, so it should not stay in a published design.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
