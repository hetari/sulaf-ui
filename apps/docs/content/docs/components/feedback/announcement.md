---
title: Announcement
description: A small pill or banner that says what is new.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Badge: https://www.shadcn-vue.com/docs/components/badge
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/announcement
---

::component-preview
---

name: announcement/basic
align: center
customize: true
replay: true
---

::

`Announcement` is a pill or a full-width banner with short news, such as a release or a maintenance window. Put it above a headline or at the top of an app, and link it to the page with the details. For a message about what the reader is doing now, such as a form that failed to save, use the shadcn-vue Alert.

## Installation

::install-tabs{item="reka/announcement"}
::

## Layout

Import the parts and compose them together. Use only the parts that you need.

```vue
<script setup lang="ts">
import {
  Announcement,
  AnnouncementArrow,
  AnnouncementClose,
  AnnouncementContent,
  AnnouncementDescription,
  AnnouncementMedia,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/components/announcement";
</script>

<template>
  <Announcement>
    <AnnouncementTag />
    <AnnouncementMedia />
    <AnnouncementContent>
      <AnnouncementTitle />
      <AnnouncementDescription />
    </AnnouncementContent>
    <AnnouncementArrow />
    <AnnouncementClose />
  </Announcement>
</template>
```

## API Reference

::api-reference{item="reka/announcement"}
::

## Examples

### Banner

With `variant="banner"`, the announcement is a square strip across the full width. Put it above your site header. The close button sits at the end.

::component-preview
---

name: announcement/banner
align: center
customize: true
replay: true
---

::

### ASCII background

With `ascii`, a field of characters moves behind the content and lights up around the pointer. The first demo shows it. To change the characters or their size, leave `ascii` off and put an `AnnouncementAscii` inside the pill.

```vue
<Announcement>
  <AnnouncementAscii :cell-size="10" glyphs=" .:-=+*#%@" />
  <AnnouncementContent>
    <AnnouncementTitle>Version 2 is here</AnnouncementTitle>
  </AnnouncementContent>
</Announcement>
```

### Marks and arrow

Overlapping marks at the start and an arrow at the end. The whole pill is the link.

::component-preview
---

name: announcement/media
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the tag changes its word at once. The arrow and the ASCII field do not move.

::component-preview
---

name: announcement/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

The close button follows the [button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/). The link is a native link.

| Key                 | Description                                        |
| :------------------ | :------------------------------------------------- |
| `Tab` / `Shift+Tab` | Moves focus between the link and the close button. |
| `Enter`             | Follows the link, or presses the close button.     |
| `Space`             | Presses the close button.                          |

After the close button removes the announcement, focus moves to the next control on the page. If there is none, it moves to the control before.

Make `AnnouncementContent` a link with `as="a"`, or with `as-child` around a router link. The link then covers the whole pill, and its text is the name of the link. When there is no close button, you can make the `Announcement` itself the link.

Screen readers do not read the ASCII field, the arrow, or the action word of the tag. If the marks in `AnnouncementMedia` are only decoration, set `aria-hidden` on it.

## Notes

### Announcement

Built on top of [Badge](https://www.shadcn-vue.com/docs/components/badge).

For a light around the pill, install [Border Beam](/docs/components/animation/border-beam) and put `<BorderBeam />` inside `Announcement`.

| Data Attribute  | Value                                                        |
| :-------------- | :----------------------------------------------------------- |
| `[data-filled]` | Present with the `default`, `destructive` and `banner` looks |

### AnnouncementTag

Built on top of [Badge](https://www.shadcn-vue.com/docs/components/badge).

### AnnouncementContent

On narrow screens, long text wraps. From the `sm` breakpoint, it stays on one line and ends with an ellipsis, so keep the message short.

### AnnouncementClose

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button).
