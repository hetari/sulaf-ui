---
title: Android
description: An Android phone frame for an app screenshot, a screen recording or a screen built in markup.
new: true
component: true
item: android
---

::component-preview
---

name: android/basic
align: center
customize: true
---

::

Android draws a phone around a screenshot, a screen recording, or your own markup. The phone uses your theme's colors and scales with the width you give it. Use it to show an app screen on a landing page or next to a feature.

For an iOS app, use [iPhone](/docs/components/mockups/iphone). For a website, use [Browser](/docs/components/mockups/browser).

## Installation

::install-tabs{item="android"}
::

## Layout

Import the component. Pass it a screenshot or a recording, or wrap your own screen.

```vue
<script setup lang="ts">
import { Android } from "@/components/android";
</script>

<template>
  <Android />
</template>
```

## API Reference

::api-reference{item="android"}
::

## Examples

### Screen recording

The recording plays by itself. If the user asks for reduced motion, it waits and shows the video controls.

::component-preview
---

name: android/video
align: center
---

::

### Screen built in markup

Put your screen in the slot. Leave space at the top for the camera.

::component-preview
---

name: android/markup
align: center
---

::
