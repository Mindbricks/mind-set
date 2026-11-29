---
title: LOOP_INNER_RESULT_NOT_ON_THIS
code: LOOP_INNER_RESULT_NOT_ON_THIS
severity: warning
summary: an expression reads this.<actionName> for a loop inner action that declares no contextPropertyName
---

# `LOOP_INNER_RESULT_NOT_ON_THIS`

Severity: **warning**. An expression reads this.<actionName> for a loop inner action that declares no contextPropertyName.

## What it means

An expression reads `this.<actionName>`, and `<actionName>` is an inner action of a `LoopAction`
(listed in its `actions`) that declares no `contextPropertyName`. A top-level action stores its result
under its name; an inner action of a loop does not. The loop step keeps the result in its own step
record (`stepResults['<actionName>_<stepIndex>']` inside the loop, the loop's own result after it), and
`this.<actionName>` stays `undefined` inside and after the loop. A guard or a condition built on it is
constant. See [Parallel and loops](../../workflow/parallel-and-loops.md) and the
[Runtime context card](../../business-apis/runtime-context.md#action-results).

## How to fix

- Give the inner action a `contextPropertyName` and read that name: `this.<contextPropertyName>` holds
  the value of the last step in which the action ran, and `this.<loopItemName>.<contextPropertyName>`
  the value of an object item.
- Or read the step record: `stepResults['<actionName>_' + stepIndex]` inside the loop, or the loop's
  result (an array of per-step records keyed by inner action name) after it.

## When it may stay

Never: the read is `undefined` on every request. An action that a workflow stage also schedules on its
own writes its top-level slot and does not draw the finding.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
