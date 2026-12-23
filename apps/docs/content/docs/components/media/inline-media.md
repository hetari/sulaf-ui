---
title: Inline Media
description: Small pictures, videos and emoji that sit inside a line of text.
new: true
component: true
item: reka/inline-media
---

`InlineMedia` puts a small picture, video or emoji between the words of a headline. Its size is in `em`, so it grows and shrinks with the text. Give it several items and it changes from one to the next.

::component-preview
---

name: inline-media/basic
align: center
customize: true
replay: true
---

::

## Installation

::install-tabs{item="reka/inline-media"}
::

## Layout

Put the component inside the text. For media that changes, pass `items` and draw each one in the slot.

```vue
<script setup lang="ts">
import { InlineMedia } from "@/components/inline-media";

const photos = ["/one.jpg", "/two.jpg"];
</script>

<template>
  <h1>
    Built
    <InlineMedia v-slot="{ item }" :items="photos" shape="pill">
      <img :src="item" alt="" />
    </InlineMedia>
    by hand
    <InlineMedia variant="tile">🎧</InlineMedia>
  </h1>
</template>
```

## API Reference

::api-reference{item="reka/inline-media"}
::

## Examples

### Pill and circle

Two media in one headline, each with its own items and interval.

::component-preview
---

name: inline-media/headline
align: center
replay: true
---

::

### Portrait

::component-preview
---

name: inline-media/artist
align: center
replay: true
---

::

### Emoji tiles

With `variant="tile"`, an emoji sits on a small raised card.

::component-preview
---

name: inline-media/emoji
align: center
replay: true
---

::

### Rounded square

::component-preview
---

name: inline-media/travel
align: center
replay: true
---

::

### Transitions

`transition` sets how one item changes into the next.

::component-preview
---

name: inline-media/transitions
align: center
replay: true
---

::

### Controlled

Use `v-model:index` to choose the item yourself, and `:interval="0"` to stop the automatic change. This media carries meaning, so it has a `label`.

::component-preview
---

name: inline-media/controlled
align: center
---

::

### Video

Put a muted `<video>` in the slot. The component does not stop a video, so start it from code and leave it paused for users who ask for reduced motion.

::component-preview
---

name: inline-media/video
align: center
---

::

### No animation

With `disableAnimation`, the items do not change by themselves, and a change from outside happens at once.

::component-preview
---

name: inline-media/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### Screen readers

Without `label`, the whole component is hidden from screen readers, and they read only the words around it. That is right for decoration. When the media says something that the words do not, set `label`. The `alt` text of an image inside the component is not read, so leave it empty. Do not put links or buttons in the slot.

### Automatic change

The change waits while a mouse pointer is over the media and while the browser tab is hidden. It does not run for users who ask for reduced motion. A page where the media changes for more than five seconds also needs a way to stop it that works without a mouse: bind `interval` to a pause button and pass `0`.

### Size

Each shape has a size in `em`. To change it, set `class`, such as `class="w-[2.4em]"`.

| Data Attribute      | Value                                          |
| :------------------ | :--------------------------------------------- |
| `[data-shape]`      | `"square" \| "portrait" \| "pill" \| "circle"` |
| `[data-variant]`    | `"default" \| "tile"`                          |
| `[data-transition]` | `"blur" \| "fade" \| "slide" \| "flip"`        |
| `[data-state]`      | `"active" \| "inactive"`, on each item.        |
