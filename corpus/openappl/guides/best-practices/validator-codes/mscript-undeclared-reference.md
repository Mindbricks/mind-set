---
title: MSCRIPT_UNDECLARED_REFERENCE
code: MSCRIPT_UNDECLARED_REFERENCE
severity: warning
summary: a script reads this.<name> but nothing on the API declares or binds that name
---

# `MSCRIPT_UNDECLARED_REFERENCE`

Severity: **warning**. A script reads this.<name> but nothing on the API declares or binds that name.

## What it means

An MScript expression reads `this.<name>`, but no request parameter, no action `contextPropertyName`
and no framework-bound name with that key exists on the API. At runtime the read is `undefined` and the
step fails downstream without an error: a where clause matches the wrong rows, a validation is
constant, an inter-service call goes out without the value. See [Step context](../../mscript/step-context.md).

The commonest causes:

- a typo, or a name from another API;
- a name the API's own context never had, such as a value that only another API declares, or a
  session field read without `this.session.` in front of it.

Three look-alike reads have a code of their own and never draw this one:

- **an auto filter of a list** read as `this.<property>`: it binds as `this.filter_<property>`,
  and the bare read is [`MSCRIPT_LIST_AUTO_FILTER_BARE_READ`](mscript-list-auto-filter-bare-read.md);
- **the result of a loop's inner action** read as `this.<actionName>` when the action declares no
  `contextPropertyName`: [`LOOP_INNER_RESULT_NOT_ON_THIS`](loop-inner-result-not-on-this.md);
- **a row field read flat**: on get, update and delete the fetched row is `this.<object>` (alias
  `this.instance`), never flat: the error `MSCRIPT_FLAT_INSTANCE_FIELD_READ`.

## How to fix

- Declare the name: add it to `parameters.requestParameters`, or set it as an earlier action's
  `contextPropertyName`.
- Fix the spelling or the binding (see the [Runtime context card](../../business-apis/runtime-context.md)
  for what `this` holds per API type and step).
- Do not "decide" this on the strength of a guide sentence. Look the name up in the generated
  `_api.json` or the manager of the API: the finding is exact about what the build binds.

## When it may stay

Almost never. The one legitimate case is a name the runtime binds that the validator does not model
yet. A ledger line then names the generated binding (the file and the member of the manager that holds
it) and the validator version it was checked under, so the next version can re-open it. "As the guide
says" is not a reason: it is the sentence this code exists to catch.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
