---
title: WAITINGROOM_TRANSPORT_NOT_SERVED
code: WAITINGROOM_TRANSPORT_NOT_SERVED
severity: warning
summary: a waiting room asks for a websocket position channel, which no service serves yet
---

# `WAITINGROOM_TRANSPORT_NOT_SERVED`

Severity: **warning**. A waiting room asks for a websocket position channel, which no service serves yet.

<!-- Emitted from: `src/patterns/custom/WaitingRoom.ts`. Sample message: WaitingRoom "flashSale" sets positionChannel.transport "websocket", but no websocket position channel is served yet -->

## What it means

The room sets `positionChannel.transport` to `websocket`. The generated position route
`GET /waitingrooms/<room>/:ticketId/position` serves Server-Sent Events. Node.js, .NET, Java, Python,
and Go advertise `"sse"` in the join answer. Rust can still advertise `"websocket"` for this
declaration, so clients that follow that value will fail to connect.

## How to fix

- Set `positionChannel.transport` to `sse`, or remove it: `sse` is the default.
- Connect clients to the position URL with an `EventSource` (or any SSE reader).

## When it may stay

Existing clients that connect over SSE can keep using the position channel. Set the room's
transport to `sse` so every backend advertises the same transport it serves.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
