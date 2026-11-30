# DecisionQuestion (brief)

**Level:** `subsection` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [DecisionQuestion.md](./DecisionQuestion.md) · Ontology: [DecisionQuestion in Part 1](../ontology/DecisionQuestion.md)

One typed question inside a DecisionAction's bundle.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Question identifier within the action, and the key the answer is written under in the context: `this.decisions.<actionName>.<name>`. |
| `type` | `DecisionQuestionType` | yes |  | `noul`, `choice`, `score` | The question shape (DecisionQuestionType). |
| `instructions` | `Text` | yes |  |  | The statement or instruction the provider judges, in plain language. |
| `criteria` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | [choice] The option map: each entry's `name` is the key the answer returns and its `value` is the description the provider judges against. [score] The ordered |
| `defaultAnswer` | `String` | no |  |  | The answer substituted when `onLowConfidence` or `onProviderError` is `defaultAnswer`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
