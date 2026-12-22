---
title: Cursor
description: Another person's pointer, with a name tag and a short message.
new: true
component: true
item: cursor
---

`Cursor` draws another person's pointer at the position you give it, with their name and a short message. Use it on a shared canvas, document or whiteboard, or in a mockup of one. To show who is here, and not where they are, use a row of [Avatar](https://www.shadcn-vue.com/docs/components/avatar) components.

::component-preview
---

name: cursor/basic
align: center
customize: true
replay: true
---

::

## Installation

::install-tabs{item="cursor"}
::

## Layout

Import the parts and compose them inside a positioned parent, such as one with `relative`.

```vue
<script setup lang="ts">
import { Cursor, CursorBody, CursorMessage, CursorName, CursorPointer } from "@/components/cursor";
</script>

<template>
  <Cursor :x="80" :y="40">
    <CursorPointer />
    <CursorBody>
      <CursorName>Sara</CursorName>
      <CursorMessage>Move this up a bit?</CursorMessage>
    </CursorBody>
  </Cursor>
</template>
```

## API Reference

::api-reference{item="cursor"}
::

## Examples

### Several people

Give each person a `color`.

::component-preview
---

name: cursor/collaborators
align: center
customize: true
---

::

### Live pointers

Move your pointer or finger in the box. Open the page in a second window, side by side, and each window shows the pointer of the other.

::component-preview
---

name: cursor/live
align: center
customize: true
---

::

### No animation

Turn off the glide between positions.

::component-preview
---

name: cursor/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### Cursor

With nothing in its default slot, `Cursor` draws the arrow and the tag for you.

`x` and `y` count from the left edge in right-to-left pages too. If people have different canvas sizes or zoom levels, send canvas coordinates and convert them before you pass them.

`Cursor` only draws. You send the positions. Between tabs of one browser, use `useBroadcastChannel` from VueUse, as the live example does.

```ts
const board = useTemplateRef("board"); // The positioned parent.
const { post } = useBroadcastChannel({ name: "cursor" });

useEventListener(board, "pointermove", (event) => {
  const rect = board.value!.getBoundingClientRect();
  post({ x: event.clientX - rect.left, y: event.clientY - rect.top });
});
```

To reach other people, send the same data through a server, such as a WebSocket or a realtime service.

The cursor glides to each new position in 150ms. Change it with a class such as `duration-300`.

A cursor near the edge can make the page scroll. To stop this, add `overflow-clip` to the parent.

For `color`, use an opaque color that stands out from the background.

The cursor does not take pointer events, so people can click through it. It has no live region: a screen reader does not announce moves or new messages.
