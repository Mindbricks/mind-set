# AgentHub module authoring, page 3: design rules

One section page of the AgentHub module procedure. The card [`../agent-hub-blueprint.md`](../agent-hub-blueprint.md) holds the steps and one line
per rule (ids `AH3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 3. Design rules

- **Tool sources are selective.** Start with read APIs (`list*`, `get*`);
  add write APIs only where an agent's purpose requires them; exclude
  destructive / admin-only APIs explicitly.
- **Verify every referenced API exists** in the service's routes as the
  blueprint defines them (`openappl/compiler/05-business-apis.md` derives
  them) before naming it in `apiTools`
  or exposing its service in `toolSources`. A service with no APIs gets
  no toolSources entry and no apiTools references — record the gap in
  your report so a later change request can add the tools when that
  service's design lands.
- **Do not duplicate the platform assistant.** The `mcpbff` transform
  service already provides a general-purpose chat assistant over the
  project's APIs — design agents that add SPECIFIC business value (a
  domain-intelligence task agent, a workflow/orchestrator agent), per the
  spec's agent list.
- **Orchestrator agents** declare their sub-agents in
  `toolSettings.agentTools`; every named sub-agent must itself exist
  under `agentHub/aiAgents`.
- **Keep chat agents' token use flat.** Every provider call of a run
  re-sends the whole conversation, every earlier tool result included, so
  a chat agent that does bulk work (read 100 records, update each) in one
  context grows its input superlinearly; the runtime logs
  `AgentRunInputGrowth` when it happens. Design against it:
  - **Delegate bulk work.** The chat agent plans; a task worker agent named
    in its `toolSettings.agentTools` does the bulk part. The worker runs as
    `invoke_agent_<name>({ message })` in a FRESH context under the caller's
    own session, and only its answer comes back. Validation warns
    (`AGENT_CHAT_MANY_API_TOOLS_NO_DELEGATION`) on a chat agent with 8 or more
    `apiTools` and no `agentTools`.
  - **Set `chatSettings.summarizeAfter`** (for example `40`) on chat agents
    with tool loops. The default `0` only drops the oldest messages once the
    model window is nearly full.
  - **Elide old tool results:** `guardrails.elideToolResultsAfter` (keep the
    newest N results whole, stub the older ones) and/or
    `elideToolResultsOverChars` (stub only the large ones), and
    `chatSettings.maxToolResultCharsInHistory` (cap tool results in the
    stored history, for example `4000`). All three are off by default.
  - **Bound the run:** `guardrails.maxTokenBudget` finishes a runaway run
    with a partial answer; `maxToolResultChars` (default 16000) caps one
    result.
  - **Compact list APIs.** A list API an agent calls should be paged and
    return few columns (a dedicated index API whose
    `selectClause.selectProperties` names them beats the full record list).
- **Kafka-triggered agents:** `dataMapping` is evaluated with `message`
  bound to the FULL published event envelope, not the bare record. For
  API/DB events the record sits under its data-object name — reach fields
  as `message.<dataObjectName>.<field>` (`message.review.comment`), never
  `message.<field>` (that reads the envelope, silently yields
  `undefined`, and the agent sees empty input). Derive topic names from the
  blueprint and the event-bus rules (`openappl/compiler/07-event-bus.md`);
  when the shape is uncertain, write a sample envelope from those rules and
  check that every mapped field resolves in it rather than to `undefined`.
