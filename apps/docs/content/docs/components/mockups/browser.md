---
title: Browser
description: A browser window to frame a website screenshot, a screen recording or a live page, with the URL you choose.
new: true
component: true
item: browser
---

::component-preview
---

name: browser/basic
align: center
customize: true
---

::

Browser draws a macOS window with your URL in the address bar. Fill it with a screenshot, a screen recording, or your own live markup. Use it to show a website in a hero, a changelog, or a case study.

For a mobile app, use an [iPhone](/docs/components/mockups/iphone) or an [Android](/docs/components/mockups/android) instead.

## Installation

::install-tabs{item="browser"}
::

## Layout

Import the component and give it a screenshot or your own markup.

```vue
<script setup lang="ts">
import { Browser } from "@/components/browser";
</script>

<template>
  <Browser />
</template>
```

## API Reference

::api-reference{item="browser"}
::

## Examples

### Screen recording

The recording plays muted, in a loop. With reduced motion, the viewer presses play. This demo also uses the simple toolbar.

::component-preview
---

name: browser/video
align: center
---

::

### Live page

Put your markup in the slot to fill the screen. Content that does not fit is cut off.

::component-preview
---

name: browser/live
align: center
---

::
