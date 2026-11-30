# VideoRoomBroadcastSettings (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomBroadcastSettings.md](./VideoRoomBroadcastSettings.md) · Ontology: [VideoRoomBroadcastSettings in Part 1](../ontology/VideoRoomBroadcastSettings.md)

Live-broadcast delivery for webinar and broadcast room kinds.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hlsEnabled` | `Boolean` | no | `true` |  | When true (default), the room session is packaged to HLS and viewers receive the playback URL (written to the session record and returned by the token route |
| `dvrWindowMinutes` | `Integer` | no | `0` |  | Reserved on nodejs: intended minutes of rewindable DVR window retained in HLS output; 0 (default) means live edge only. |
| `rtmpIngestEnabled` | `Boolean` | no | `false` |  | Declares that the room's publisher streams from an external RTMP encoder (OBS, vMix, hardware). |
| `latencyMode` | `VideoBroadcastLatencyMode` | no | `"standard"` | `standard`, `low` | Delivery latency/scale trade-off for the HLS output. 'standard' = normal HLS latency (~10-30s), maximum CDN compatibility (default); 'low' = low-latency HLS |
| `maxViewers` | `Integer` | no |  |  | Reserved on nodejs: intended cap on concurrent broadcast viewers (playback grants). |
| `simulcastTargets` | [`VideoSimulcastTarget`](./VideoSimulcastTarget.brief.md)[] | no |  |  | External RTMP endpoints the provider egress pushes the program feed to in parallel with (or instead of) HLS — this is where YouTube Live / Twitch / LinkedIn |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
