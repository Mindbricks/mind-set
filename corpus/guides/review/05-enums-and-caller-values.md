# Review, page 5: enums, values the caller should not choose

One section page of the review checklist. The card [`../review.md`](../review.md) holds the steps and one line
per rule (ids `RV5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`review.md`); the card's section table says which page holds it.

## 8. Enums and their defaults

**Check.** For every property of type `Enum`:

- `enumOptions` has at least one value, with one casing project-wide (lowercase is the
  convention, status values in passive form: `approved`, `rejected`);
- no two options differ only by case, underscore or one letter;
- a required enum has a `defaultValue` that is one of its options, or every create API
  writes it;
- `defaultValue` is a literal, not an MScript object;
- MScript compares the property only with values from its options.

**Why.** Options that drift in spelling (`canceled`, `cancelled`) are two different
values at run time, and comparisons against the other spelling never match. A default
that is not an option writes a value the API boundary then refuses. A required enum with
no default and no data clause item fails every create.

**Fix.** Normalise the option list, pick a default from it, and use the same strings in
every expression and every design document.

| Code | Severity | Rule |
|---|---|---|
| `ENUM_MIN_OPTIONS` | error | an enum without options |
| `ENUM_DUPLICATE_VALUE`, `ENUM_NEAR_DUPLICATE_VALUE`, `ENUM_TYPO_VALUE` | warning | options that are the same value in different spellings |
| `INVALID_DEFAULT_VALUE` | error | a default that is an MScript object instead of a literal |
| `MSCRIPT_ENUM_LITERAL_UNKNOWN` | error | an expression compares the property with a value outside its options |
| (none) | manual | a `defaultValue` that is not one of the options |

## 9. Values the caller should not choose

**Check.** Data clause items of create and update APIs do not take from the request any
value the system must decide: prices and amounts, statuses that a workflow or a payment
moves, owner and tenant ids, counters, approval flags.

**Why.** A request value is whatever the caller sends. An order whose amount comes from
the request is paid at the price the buyer chose. The payment flow itself reads the
amount from the stored order, so the stored value has to be right.

**Fix.** Compute the value server side: from a related record (a static join or a fetch
action), from a constant in the data clause (`{ "js": "'pending'" }`), or from a library
function.

| Code | Severity | Rule |
|---|---|---|
| (none) | manual | a money, status or identity value written from a request parameter |

**The built-in user APIs.** The auth service's own user APIs (`createUser`, `updateUser`,
`register`, `updateProfile`, ...) write every custom user property they receive. When the
design says a user field is set only by one flow (a provisioning mark, an approval flag),
or a value combination is not allowed, the blueprint needs an
`authentication.builtInApiChecks` entry on each built-in API that could write it, with
status 400 or 422 (a 401 / 403 check is skipped for the API's absolute roles). Without it,
an admin call stores the value. See
[Rules on the built-in user APIs](../../openappl/guides/system-services/authentication/users.md#rules-on-the-built-in-user-apis-builtinapichecks).

| Code | Severity | Rule |
|---|---|---|
| (none) | manual | a design rule on a user field that no `builtInApiChecks` entry or `requirementCheck` enforces |
| `BUILTIN_API_CHECK_SKIPPED_FOR_ABSOLUTE_ROLES` | warning | a 401 / 403 check that the admin roles skip |
