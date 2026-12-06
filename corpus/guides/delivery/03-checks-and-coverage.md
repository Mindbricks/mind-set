# Delivery, page 3: whole-project checks, the spec-coverage gate

One section page of the delivery discipline guide. The card [`../delivery.md`](../delivery.md) holds the steps and one line
per rule (ids `DL3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`delivery.md`); the card's section table says which page holds it.

## 3. Whole-project checks

A service validates alone. These checks span the project, so they are the author's job
after the last service is written:

- **Every consumed topic has a producer.** A Kafka-triggered API or an event subscription
  that listens for a topic nothing raises never runs, and nothing reports it. The reverse
  direction is checked in the review (every published topic has a consumer, or the
  announcement is intended; [review](../review.md) section 10).
- **Every DataView has at least one consuming API.** The DataView is **wired**
  (`dataViewName` on a get or list API of a service), not merely defined.
- Every cross-service reference (`<service>:<Object>`, interservice calls, remote objects)
  names a service and an object that exist in the blueprint, or in the `servicePlan` (see
  [the service plan](../../openappl/guides/blueprint/service-plan.md)).
- Every provider a pattern names exists
  ([Project settings and providers](../project-settings.md), the hold rule).

## 4. The spec-coverage gate

OpenAPPL requires only the blueprint. The design flow is a strong recommendation for blueprint
quality. Skip it only at the user's explicit request, and keep any design documents already written.

Skip the gate when there are no design documents.
Run it **before the report, not after** whenever design documents exist. It reads the blueprint
to map each design document to the artifact that proves it was implemented:

```bash
mindset spec-coverage blueprint.json
```

A plan, a todo list and the session's own recollection are all inadmissible: the whole
point is that a module can be owned, started, validated clean and still never written.

| Document | Proof |
|---|---|
| `project-basic-setup` | `projectSettings` is present |
| `auth-spec` | `authentication` is present |
| `bff-spec` | `bffService.dataViews` has at least one entry |
| `agent-hub-spec` | `agentHub.aiAgents` has at least one entry |
| `notification-definitions` | `notificationService.eventNotifications` has at least one entry |
| `microservice-definitions` | the service roster resolves to the blueprint's services |
| `service-spec-<name>` | the service `<name>` exists in `services` |
| `frontend-spec` | not checked: the frontend is not part of the blueprint |
| `prd`, `use-cases`, `user-stories`, `project-description-report`, `interview-record`, `test-plan`, `test-report` | narrative: they produce no blueprint artifact and are exempt |

Exit 0 means covered. Exit 1 names each document that produced nothing (EMPTY) or has no
coverage rule (UNMAPPED). Clear a row by authoring the artifact (and, for an unmapped
document, adding a coverage rule), or, when no artifact is the right answer, by
**recording the decision**:

```bash
mindset spec-coverage blueprint.json \
  --declare agent-hub-spec --reason "<why no artifact is correct>" --by "<who decided>"
```

The decline lands in `design/spec-ledger.json` with non-blank `reason`, `by` and `at`. A
decline missing any of them clears nothing, and a decline never clears an error of the
gate itself. A later session reads the decision instead of re-litigating it or missing it
again; carry the same sentence into the hand-over. A project with design documents does not
reach the report with an undeclared gap.

The gate checks that the target **exists**, not that it is complete. The completeness check
of the authoring procedure stays yours.
