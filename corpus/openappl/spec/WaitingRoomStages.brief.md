# WaitingRoomStages (brief)

**Level:** `section` · **Family:** [WaitingRoom](../ontology/families.md#waitingroom) (domain `Service`)

Full page: [WaitingRoomStages.md](./WaitingRoomStages.md) · Ontology: [WaitingRoomStages in Part 1](../ontology/WaitingRoomStages.md)

The staged admission gates of a WaitingRoom (section): the ordered `stages` list — room 0 (the entry room a join lands in) through the final room (final admission mints the QueToken).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `stages` | [`WaitingRoomStage`](./WaitingRoomStage.brief.md)[] | no |  |  | The ordered list of staged admission gates (WaitingRoomStage[]) — room 0 (the entry room a join lands in) through the final room (final admission mints |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
