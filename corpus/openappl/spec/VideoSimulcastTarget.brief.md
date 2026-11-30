# VideoSimulcastTarget (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoSimulcastTarget.md](./VideoSimulcastTarget.md) · Ontology: [VideoSimulcastTarget in Part 1](../ontology/VideoSimulcastTarget.md)

One external RTMP push target of a broadcast (e.g. a YouTube Live / Twitch / LinkedIn Live endpoint).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique target identifier. |
| `rtmpUrl` | `String` | yes |  |  | The target's RTMP(S) ingest URL, e.g. 'rtmp://a.rtmp.youtube.com/live2'. |
| `streamKey` | `String` | yes |  |  | The target's stream key. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
