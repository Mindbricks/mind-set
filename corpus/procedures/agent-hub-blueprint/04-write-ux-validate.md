# AgentHub module authoring, page 4: write order, UX intent, validate and gate

One section page of the AgentHub module procedure. The card [`../agent-hub-blueprint.md`](../agent-hub-blueprint.md) holds the steps and one line
per rule (ids `AH4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 4. Write order (sharded)

Scaffold-then-fill: derive the inventory from the spec first (hub basics,
one toolSources entry per exposed service, the agent list with each
agent's sections), then author one named item at a time. Run
`mindset validate blueprint.json` after each write and resolve every
error before moving on.

1. **`agentHub/hubSettings/hubBasics`**: merge in `description`,
   `enableDynamicAgents` (with `dynamicAgentRoles` / `maxDynamicAgents`
   only when true), `toolRefreshIntervalMinutes`, and the
   `frontendDocument` (section 5).
2. **Each tool source: ONE complete edit at
   `agentHub/hubSettings/toolSources/<serviceName>`**: `{ serviceName,
   includeApis, excludeApis? }`.
3. **Each agent: ONE bundled edit at
   `agentHub/aiAgents/<AgentName>`** with ALL of its sections in the same
   payload (named-item semantics — send each agent complete; omit unused
   sections entirely, no empty placeholders).

## 5. Document UX intent (`frontendDocument`)

Unlike the other modules, the field lives ON the hub-basics section:
`agentHub/hubSettings/hubBasics/frontendDocument` (there is no separate
`documentation` section). Write 5-10 sentences the frontend generation
reads for the agent UI: chat surface placement (dedicated page, embedded
panel, slide-out), per-agent identity (named agents with avatars vs a
single assistant), tool-call visibility (stepwise, collapsed, hidden),
history model (persistent per-user, ephemeral, threaded), streaming
expectation, and — only when `enableDynamicAgents` is true — how end
users author new agents.

## 6. Validate, build, gate

1. Validate the module (`mindset validate blueprint.json`, then an OpenAPPL
   validation tool or compiler when one is available) and drive `agentHub` to zero errors.
2. Building the system service **`agentHub`** and checking its health
   happen on the hosting platform, outside this procedure.
3. **Machine completeness gate:** diff the spec inventory (every agent
   with its mode/tools/endpoints, every tool source) against the live
   state (`agentHub` in `blueprint.json`). Every spec agent must exist;
   every extra must be intentional; every skipped tool reference must be
   a recorded gap.
4. Report: agents written (mode + tool surface each), tool sources,
   dynamic-agents decision, cross-service gaps (services whose APIs were
   intended as tools but do not exist yet), provider-binding gaps routed
   to Phase 1, validation status.
