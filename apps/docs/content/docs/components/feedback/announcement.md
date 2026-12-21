---
title: Announcement
description: A small pill above a headline that says what is new.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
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

`Announcement` is a rounded pill with one line of news, such as a release or a maintenance window. Put it above a headline or at the top of an app, and link it to the page with the details. When the pointer reaches it, a line of light runs round it once, and the tag rolls from its first word to what a press does. For a message about what the reader is doing now, such as a form that failed to save, use the shadcn-vue Alert.

## Installation

::install-tabs{item="reka/announcement"}
::callout{type="tip" title="Global CSS"}
The CLI **adds the rules from `announcement.css` to your global stylesheet**. You do not need to import a CSS file.
::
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

With `variant="banner"`, the announcement is a square strip across the full width. Put it above your site header. The close button sits at the end, and the strip has no running light.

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
---

::

## Accessibility

Make `AnnouncementContent` a link with `as="a"`, or with `as-child` around a router link. The link then covers the whole pill, and its text is the name of the link. When there is no close button, you can make the `Announcement` itself the link. The ASCII field, the arrow and the action word of the tag are hidden from screen readers. Also set `aria-hidden` on `AnnouncementMedia` if its marks are only decoration.
