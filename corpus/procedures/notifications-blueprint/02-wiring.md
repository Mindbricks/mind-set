# Notifications module authoring, page 2: per-notification wiring, targets

One section page of the notifications module procedure. The card [`../notifications-blueprint.md`](../notifications-blueprint.md) holds the steps and one line
per rule (ids `NB2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 2. Per-notification wiring decisions

For each definition in `notification-definitions`, for each of its
channels:

1. **Name** — the definition's camelCase name. With a single channel keep
   the name clean (`orderCreated`, jobType `email`) — do NOT append a
   channel suffix. Only multi-channel definitions get disambiguated names
   (`fraudAlertEmail` / `fraudAlertSms`).
2. **Trigger topic** (`eventDataSettings.channel`) — the Kafka topic the
   listener subscribes to. Derive the REAL topic names of the producing
   service from the blueprint with the event-bus rules
   (`openappl/compiler/07-event-bus.md`); never guess casing. API-event topics are
   `{codename}-{service}-service-{resource}-{actionPassiveForm}`, DB-event
   topics `{codename}-{service}-service-dbevent-{object}-{created|updated|deleted}`,
   all lowercase. A service publishes route events only for the apis that
   set `raiseApiEvent`; explicit `PublishEventAction`s publish their own
   topics. The full four-slot bare-vs-wire table is in
   `blueprint-authoring.md`, "Topic slots".
3. **Payload view** (`eventDataSettings.dataViewName`) — the DataView the
   listener fetches to hydrate template + targets. Verify the name exists
   in `bffService/dataViews` of `blueprint.json`. When the event payload
   alone carries everything the template and targets need, omit the view
   (leave `dataViewName` null) and reference payload fields directly. If a
   needed view is missing, that is a bff-spec gap: route it back to the
   orchestrator (the bff task owns `bffService`) — never write into
   `bffService/dataViews` from this task.
4. **`dataViewIdPathInPayload`** — the key the listener reads from the
   event to look up the view's main record. It resolves against the
   RECORD the event carries (the unwrapped `data`), never the wire
   envelope — write it BARE (`orderId`), never `data.`-prefixed (a
   `data.` prefix resolves to nothing and the notification silently never
   sends). Default is `id` (the record's own id) — omit the field in that
   usual case.
5. **`condition`** (optional MScript) — the receiver carries exactly five
   members: `this.payload`, `this.dataSource` (the fetched view result),
   `this.old`, `this.actor`, `this.metadata`, and it is NULL-NORMALIZED:
   absent members become empty objects, and reads through absent data
   yield `undefined` at any depth instead of throwing. The expression is
   then EVALUATED on that — a positive check (`this.dataSource.tier ===
   'gold'`) folds to false and silently skips, while a negated or
   absence-testing check (`!this.dataSource.blocked`) evaluates TRUE and
   FIRES. Re-read every condition with this in mind, especially on
   notifications with no `dataViewName`.
6. **Templates** — EJS (`<%= field %>`) against the hydrated data. HTML
   body for email; short plain text for sms/push. Use REAL field names
   from the bound DataView (or the payload when unbound) — verify against
   the view's `viewBasics.properties` and aggregate names.
7. **`isStored`** — true for `inApp` (so it lists in the notification
   center); false for email/sms/push.

### Targets

One named item per recipient under
`.../eventNotifications/<Name>/targets/<TargetName>`:

- **`targetKind`** — default `userId`: the value at `targetPathInData` is
  a project user id (contact handles are looked up via the auth
  service). Direct-handle kinds (`email`, `phoneNumber`, `deviceToken`,
  ...) skip the lookup. Audience kinds `role` / `userGroup` fan out to a
  declared audience: set `targetValue` to the role VALUE (a built-in like
  `admin` or a custom `roleItems[].value`) instead of a data path, and in
  multi-tenant projects set `scope` (`tenant` default / `global`).
- **`targetPathInData`** — dot-path to the id/handle inside the
  notification data; rooted at the RECORD, not the envelope. For arrays
  set `isArray: true` (and, when the array holds objects,
  `targetUserIdInArrayTargetItem` for the per-item id field).
- **`condition`** (optional MScript) — per-target gate; the target data
  binds as `target` (without `this`), the view result as
  `this.dataSource`.

Map each spec target to the cheapest kind that resolves it: an
entity-bound persona (buyer, seller, owner) is a `userId` path on the
view; a role-wide audience (all admins) is `targetKind: 'role'` +
`targetValue`. A target that resolves to nothing is a spec gap — record
it in the report, do not fabricate a path.
