# AgentHub module authoring — core procedure

Harness-agnostic. Every step names the blueprint path it reads or edits. Extracted
from the Ada corpus (#4400); provenance and translation notes in
`../README.md`. Companion to `blueprint-authoring.md` — its tool semantics
(section 3), authoring loop (section 9), MScript descriptor rule, and
result discipline apply here unchanged. This guide covers only what is
DIFFERENT about the AgentHub module.

**Task shape.** You are given the project's `agent-hub-spec` (the design
document `design/agent-hub-spec.md`, written in the design phase) and the current blueprint
state. You author the `agentHub` module — hub settings, tool sources, and
the AI agents — validate clean, and prove completeness against the spec.

**Lifecycle position: Phase 4, independent** (`project-lifecycle.md`) —
no dependency on the bff/notifications pair; runs in parallel with them,
after the domain services exist (agents reference their APIs and data
objects). Gated by `hasAgentHub` in `project-basic-setup`.

---

**This file is the card.** It holds the steps and every rule as an id (`AH<page>.<k>`) and one
line; the full text is in the pages of `agent-hub-blueprint/` next to this file. Read the card
once; open a page when a step or a rule needs its detail, once per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-what-it-is.md`](agent-hub-blueprint/01-what-it-is.md) | the hub, dynamic agents, module paths |
| 2 | [`02-agent-composition.md`](agent-hub-blueprint/02-agent-composition.md) | you write an agent's sections and fields |
| 3 | [`03-design-rules.md`](agent-hub-blueprint/03-design-rules.md) | tool sources, orchestrators, token use, Kafka agents |
| 4 | [`04-write-ux-validate.md`](agent-hub-blueprint/04-write-ux-validate.md) | write order, `frontendDocument`, the gate |

## The steps

1. **Derive the inventory** from `agent-hub-spec`: hub basics, tool sources, agents (pages 1, 3).
2. **Verify every referenced API** before naming it (page 3).
3. **Write** hub basics, each tool source, each agent complete in one edit (pages 2, 4).
4. **Validate, build `agentHub`, run the completeness gate and report** (page 4).

## Rules (id and one line; the page holds the full text)

### 1. What AgentHub is: [`01-what-it-is.md`](agent-hub-blueprint/01-what-it-is.md)

- **AH1.1 All AI agents in a project belong here**: `agentHub/aiAgents/<AgentName>`, never per service.
- **AH1.2 The hub auto-activates when the first agent is authored.**
- **AH1.3 `enableDynamicAgents` is NOT the hub's on/off switch**; leave it `false` unless users author agents.
- **AH1.4 Structural map**: `hubBasics`, `toolSources`, `aiAgents`; `sys_` objects are never authored.

### 2. Agent composition: [`02-agent-composition.md`](agent-hub-blueprint/02-agent-composition.md)

- **AH2.1 `agentBasics`** holds `executionMode` and `assignedService` (never at the agent root).
- **AH2.2 `providerName` references a project-level AI provider by codename**; `systemPrompt` copied VERBATIM.
- **AH2.3 `inputSettings`**: `promptTemplate` is MScript, not Handlebars.
- **AH2.4 `toolSettings`** lists are comma-separated strings, not arrays.
- **AH2.5 `chatSettings`**: `historyStorage`, `retentionDays` only when the spec asks.
- **AH2.6 `endpointSettings`** govern public exposure; no `checkRoles` here.
- **AH2.7 `guardrails`**: one combined `maxTokenBudget`; no `maxInputTokens`.
- **AH2.8 Role gating on agent endpoints** goes through `guardrails.inputValidation` with real role values.

### 3. Design rules: [`03-design-rules.md`](agent-hub-blueprint/03-design-rules.md)

- **AH3.1 Tool sources are selective.** Reads first; destructive APIs excluded.
- **AH3.2 Verify every referenced API exists**; a service without APIs is a recorded gap.
- **AH3.3 Do not duplicate the platform assistant.**
- **AH3.4 Orchestrator agents** name sub-agents that exist in `agentTools`.
- **AH3.5 Keep chat agents' token use flat**: delegate bulk work, summarize, elide, bound the run.
- **AH3.6 Kafka-triggered agents**: `message.<dataObjectName>.<field>`, never `message.<field>`.

### 4. Write, UX, gate: [`04-write-ux-validate.md`](agent-hub-blueprint/04-write-ux-validate.md)

- **AH4.1 Scaffold-then-fill**: the inventory first, then one named item per write.
- **AH4.2 Each agent** in one bundled write with ALL its sections, no empty placeholders.
- **AH4.3 `frontendDocument`** lives ON `hubBasics`: 5-10 sentences of agent UI intent.
- **AH4.4 Machine completeness gate**: every agent and tool source; skipped tools recorded.
- **AH4.5 Report** agents, tool sources, the dynamic-agents decision, gaps, validation.
