# ChatHandlerMatch (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatHandlerMatch.md](./ChatHandlerMatch.md) · Ontology: [ChatHandlerMatch in Part 1](../ontology/ChatHandlerMatch.md)

What a chat handler claims. `kind` selects which one of the other fields is read: `command` (the word after `/`), `messageType`, `pattern` (a regular expression over the text) or `prompt` and `choice` (a reply to a push prompt of the same provider).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `kind` | `ChatHandlerMatchKind` | yes |  | `command`, `messageType`, `pattern`, `promptReply` | The matcher: 'command' (a text starting with `/<command>`), 'messageType' (a location, image, document, audio, video or contact message), 'pattern' (a regular |
| `command` | `String` | no |  |  | kind 'command': the command word without the slash, 1-32 characters of `a-z`, `0-9` and `_`, matched case-insensitively (`/Status` matches `status`). |
| `messageType` | `ChatHandlerMessageType` | no |  | `location`, `image`, `document`, `audio`, `video`, `contact` | kind 'messageType': the message type this handler claims. |
| `pattern` | `String` | no |  |  | kind 'pattern': a regular expression tested case-insensitively against the first 512 characters of the text; its capture groups are `match.<n>` |
| `prompt` | `String` | no |  |  | kind 'promptReply': the name of a prompt of this provider (`chatHandling.prompts[].name`). |
| `choice` | `String` | no |  |  | kind 'promptReply': the choice id this handler answers. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
