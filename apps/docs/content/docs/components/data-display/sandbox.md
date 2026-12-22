---
title: Sandbox
description: A live HTML, CSS and JavaScript playground with an editor, a preview and a console.
new: true
component: true
links:
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
    Tabs: https://www.shadcn-vue.com/docs/components/tabs
item: reka/sandbox
---

::component-preview
---

name: sandbox/basic
align: center
customize: true
---

::

`Sandbox` is a small playground for a tutorial or a docs page. The reader edits HTML, CSS and JavaScript files, sees the page they make, and reads its console. It has no bundler and no packages, so JSX, TypeScript and npm imports do not run. To show code that the reader edits but does not run, use a [Code Editor](/docs/components/inputs/code-editor).

## Installation

::install-tabs{item="reka/sandbox"}
::

## Layout

Import the component and pass it your files by name. `index.html` is the page, and it links the other files.

```vue
<script setup lang="ts">
import { Sandbox } from "@/components/sandbox";
</script>

<template>
  <Sandbox v-model:files="files" />
</template>
```

## API Reference

::api-reference{item="reka/sandbox"}
::

## Accessibility

### Keyboard Interactions

The view tabs and the file tabs follow the [Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/). The keys in the editor are those of the [Code Editor](/docs/components/inputs/code-editor#keyboard-interactions).

| Key                        | Description                                                  |
| :------------------------- | :----------------------------------------------------------- |
| `Tab`                      | Moves into a tab list at its open tab, then on to the panel. |
| `ArrowLeft` / `ArrowRight` | Moves to the previous or next tab.                           |
| `Home` / `End`             | Moves to the first or last tab.                              |
| `Enter` / `Space`          | Opens the focused tab, when `activationMode` is `manual`.    |
| `Escape`, then `Tab`       | Leaves the editor. In the editor, `Tab` alone indents.       |
| `ArrowUp` / `ArrowDown`    | Scrolls the console when it has focus.                       |

Opening Preview runs the code. The arrow keys, `Home` and `End` also open the tab they move to. To move without opening, set `activationMode` to `manual`.

The console is a `log`, so a screen reader reads each new line. Each editor is named after its file.

## Notes

### Sandbox

The code runs when the reader opens Preview, and again on **Run again**. It does not run on each key.

The frame has `allow-scripts`, `allow-forms` and `allow-modals`, and no `allow-same-origin`. The code cannot read your app, its cookies or its storage, open popups, or take your page to another address. It can still make network requests. The frame follows the Content Security Policy of your page, so a policy that blocks inline scripts also blocks the code. A script with an endless loop can still freeze the tab.

A `<script src>` or a stylesheet `<link>` that names a file in `files` is put inline. Module imports between files do not work. Other addresses load from the network as usual.

`unmountOnHide` applies to the Code and Preview tabs, not to the file tabs. The preview is removed when you leave it, for any value.

Built on top of [Tabs](https://www.shadcn-vue.com/docs/components/tabs), [Button](https://www.shadcn-vue.com/docs/components/button) and [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area).

Each console line has this attribute.

| Data Attribute | Value                                             |
| :------------- | :------------------------------------------------ |
| `[data-level]` | `"log" \| "info" \| "debug" \| "warn" \| "error"` |
