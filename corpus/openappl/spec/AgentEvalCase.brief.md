# AgentEvalCase (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentEvalCase.md](./AgentEvalCase.md) · Ontology: [AgentEvalCase in Part 1](../ontology/AgentEvalCase.md)

One evaluation case: an input to run the agent with and what to assert about the answer.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique case identifier within the suite. |
| `input` | `Text` | yes |  |  | The request body for the run: either a JSON object string (e.g. '{"message":"hi"}') or a plain string (wrapped as { message: <text> }). |
| `expectedContains` | `String` | no |  |  | Substring the (stringified) agent answer must contain for the case to pass. |
| `assertion` | [`MScript`](./MScript.brief.md) | no |  |  | MScript assertion evaluated against the answer — 'result' is the agent output. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `AGENT_EVAL_CASE_WITHOUT_CHECKS`

Messages and fixes: the full page.
