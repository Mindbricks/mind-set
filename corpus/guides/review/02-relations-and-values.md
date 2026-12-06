# Review, page 2: relations, required values

One section page of the review checklist. The card [`../review.md`](../review.md) holds the steps and one line
per rule (ids `RV2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`review.md`); the card's section table says which page holds it.

## 3. Relations and `onDeleteAction`

**Check.** For every property with `relationSettings`:

- the `onDeleteAction` is written, not left to the default;
- a required foreign key (`basicSettings.isRequired: true`) does not use `setNull`;
- a relation with `relationIsRequired: true` does not use `setNull`;
- the target object (and service, for `service:object`) exists.

**Why.** Deleting a parent applies each child's delete action. `setNull` on a NOT NULL
column is a constraint violation at run time, every time a parent is deleted. An omitted
action behaves as `doDelete` in the reference, which may delete more than intended.
Relations to another service and self-references do not cascade at all.

**Fix.** Choose by the shape of the relation. A child that is part of the parent and
meaningless without it: `doDelete`. An independent record that points at the parent and
must keep pointing: `restrict` (the parent's delete answers 409 `RELATION_RESTRICTED`
while children exist) or `doNothing` (with soft delete, the reference still resolves to
the archived parent). Only a pointer that may go empty gets `setNull`, and then the
column is not required.

| Code | Severity | Rule |
|---|---|---|
| `RELATION_SETNULL_ON_REQUIRED_FK` | error | `setNull` on a required foreign key |
| `RELATION_SETNULL_ON_REQUIRED_RELATION` | warning | `setNull` with `relationIsRequired: true` |
| `RELATION_TARGET_SERVICE_NOT_FOUND` | error | the relation names a service that does not exist |
| (none) | manual | `onDeleteAction` omitted |

## 4. Required properties without a value source

**Check.** For every create API, every required property of its object gets a value from
exactly one source: a `query.dataClauseItems` entry, the session
(`sessionSettings.sessionParam`), a static join (`staticJoin.jointSource`), a default
(`basicSettings.defaultValue` or `defaultFn`), or a database sequence. Every required
request parameter that matches a stored property is written by a data clause item.
Every property whose column must hold a value says `isRequired: true`; an omitted
`isRequired` means optional.

**Why.** A required column with no source fails every insert at run time. A required
parameter that nothing stores makes the caller send a value that is thrown away. An
omitted `isRequired` makes the column nullable, so no create is asked for a value: a column
the design needs filled must say `true`.

**Fix.** Add the data clause item (`{ "name": "<property>", "value": { "js":
"this.<param>" } }`), or a default, or a session binding. Do not hand-write a value for
a credential column (`basicSettings.hashed` or `isSecret`): generate it server side in an
action. Set `isRequired: true` on every column the design needs filled.

| Code | Severity | Rule |
|---|---|---|
| `MISSING_DATA_CLAUSE_ITEM` | error | a create API leaves a required property without a value |
| `CHILD_CREATE_MISSING_VALUE_SOURCE` | error | a create action inside a workflow leaves a required property without a value |
| `REQUIRED_PARAM_NOT_STORED` | warning | a required parameter matches a property no data clause writes |

**Required in some rows only.** When the design says a property is required only under a
condition ("a clinic manager has a clinic"), the property is `isRequired: false` with a
`basicSettings.requirementCheck` over `this.<property>` of the same object (on an auth user
property, `this.roleId` is the role). A missing check, or the rule left to one API's
validation while other APIs write the same object, is a finding: the other paths store the
empty value. See [Conditional requiredness](../../openappl/guides/data-modeling/property-types.md#conditional-requiredness-requirementcheck).

| Code | Severity | Rule |
|---|---|---|
| `REQUIREMENT_CHECK_UNKNOWN_FIELD` | error | the condition reads a column the object does not have |
| `REQUIREMENT_CHECK_NOT_PURE` | error | the condition reads `session`, `LIB`, the request, or assigns or awaits |
| `REQUIREMENT_CHECK_ON_REQUIRED` | warning | the property is already `isRequired: true` |
