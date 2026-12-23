---
title: iPhone
description: An iPhone frame for an app screenshot, a screen recording or a screen built in markup.
new: true
component: true
item: iphone
---

::component-preview
---

name: iphone/basic
align: center
customize: true
---

::

`Iphone` draws a phone with a Dynamic Island around a screenshot, a screen recording or your own markup. It scales with the width you give it. Use it to show an iOS app on a landing page or next to a feature.

For an Android app, use [Android](/docs/components/mockups/android). For a website, use [Browser](/docs/components/mockups/browser).

## Installation

::install-tabs{item="iphone"}
::

## Layout

Import the component. Pass it a screenshot or a recording, or wrap your own screen.

```vue
<script setup lang="ts">
import { Iphone } from "@/components/iphone";
</script>

<template>
  <Iphone />
</template>
```

## API Reference

::api-reference{item="iphone"}
::

## Examples

### Screen recording

The recording plays by itself. If the user asks for reduced motion, it waits and shows the video controls.

::component-preview
---

name: iphone/video
align: center
customize: true
---

::

### Screen built in markup

Put your screen in the slot. Leave space at the top for the Dynamic Island.

::component-preview
---

name: iphone/markup
align: center
customize: true
---

::
