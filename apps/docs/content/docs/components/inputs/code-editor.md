---
title: Code Editor
description: A window of code that people type in, colored as they type.
new: true
component: true
links:
  shadcn-vue:
    Code Block: https://www.shadcn-vue.com/docs/components/code-block
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
    Textarea: https://www.shadcn-vue.com/docs/components/textarea
item: reka/code-editor
---

::component-preview
---

name: code-editor/basic
align: center
customize: true
---

::

`CodeEditor` is a window of code that people can type in, with an optional title and copy button. Use it for code that the reader changes, such as a config to fill in. For code that is only read, use the shadcn-vue Code Block, and to run code, use [Sandbox](/docs/components/data-display/sandbox).

## Installation

::install-tabs{item="reka/code-editor"}
::

## Layout

Import the component and bind the code with `v-model`.

```vue
<script setup lang="ts">
import { ref } from "vue";

import { CodeEditor } from "@/components/code-editor";

const code = ref("const a = 1;");
</script>

<template>
  <CodeEditor v-model="code" language="ts" title="main.ts" />
</template>
```

## API Reference

::api-reference{item="reka/code-editor"}
::

## Examples

### Without a header

With no [`title`](#codeeditor) and with [`copyable`](#codeeditor) off, only the code shows. Set [`label`](#codeeditor) to give the field a name.

::component-preview
---

name: code-editor/plain
align: center
customize: true
---

::

## Accessibility

### Keyboard Interactions

No APG pattern fits a code editor, so the keys follow the [keyboard interface practice](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/).

| Key                           | Description                                                                                      |
| :---------------------------- | :----------------------------------------------------------------------------------------------- |
| `Tab`                         | Adds spaces at the cursor, in place of selected text. With several lines selected, indents them. |
| `Shift+Tab`                   | Removes one indent from the line, or from the selected lines.                                    |
| `Enter`                       | Starts a new line with the same indent.                                                          |
| `Escape`, then `Tab`          | Moves focus to the next control.                                                                 |
| `Escape`, then `Shift+Tab`    | Moves focus to the previous control.                                                             |
| `Escape`, then `Escape` again | In a dialog, closes the dialog. The first `Escape` does not close it.                            |

In a readonly editor, `Tab`, `Shift+Tab` and `Escape` work as they do elsewhere on the page.

The name of the text field is [`label`](#codeeditor), then [`title`](#codeeditor), then "Code editor". Set one of the two when a page has more than one editor. An `id` with a `<label for>` does not name the field.

## Notes

### CodeEditor

Built on top of shadcn-vue Code Block, Scroll Area and Textarea.

Attributes such as `id`, `name`, `placeholder`, `disabled` and `aria-invalid` go to the root element, not to the text field. Thus, a form does not send the code. Read the code with `v-model`.

The colors come from the Code Block highlighter, which loads in the browser. The server renders plain text. To color another language, add it to `components/ui/code-block/highlighter.ts`.

The editor grows with its code, and long lines do not wrap. To limit the height, set a `max-h-*` class, and the code scrolls.

| Data Attribute    | Value                 |
| :---------------- | :-------------------- |
| `[data-readonly]` | Present when readonly |
